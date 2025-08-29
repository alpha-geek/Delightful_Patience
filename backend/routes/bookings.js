const express = require('express');
const { Booking, User, Service, Payment } = require('../models');
const { auth, adminAuth, stylistAuth } = require('../middleware/auth');
const { sendEmail } = require('../utils/email');

const router = express.Router();

// Get all bookings (admin/stylist only)
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, date } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {};
    if (status) whereClause.status = status;
    if (date) whereClause.date = date;

    const bookings = await Booking.findAndCountAll({
      where: whereClause,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'price', 'duration'] }
      ],
      order: [['date', 'ASC'], ['time', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      bookings: bookings.rows,
      total: bookings.count,
      pages: Math.ceil(bookings.count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Get user's bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Service, as: 'service', attributes: ['id', 'name', 'price', 'duration'] },
        { model: Payment, as: 'payment', attributes: ['id', 'status', 'amount'] }
      ],
      order: [['date', 'DESC'], ['time', 'ASC']]
    });

    res.json({ bookings });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Get single booking
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'price', 'duration'] },
        { model: Payment, as: 'payment' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Check if user has permission to view this booking
    if (req.user.role === 'client' && booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Failed to get booking' });
  }
});

// Create new booking
router.post('/', auth, async (req, res) => {
  try {
    const { serviceIds, date, time, notes } = req.body;

    if (!serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
      return res.status(400).json({ error: 'At least one service must be selected' });
    }

    if (!date || !time) {
      return res.status(400).json({ error: 'Date and time are required' });
    }

    // Check if time slot is available
    const existingBooking = await Booking.findOne({
      where: { date, time, status: ['pending', 'confirmed'] }
    });

    if (existingBooking) {
      return res.status(400).json({ error: 'This time slot is already booked' });
    }

    // Get services and calculate totals
    const services = await Service.findAll({
      where: { id: serviceIds, isActive: true }
    });

    if (services.length !== serviceIds.length) {
      return res.status(400).json({ error: 'One or more services not found or inactive' });
    }

    const totalPrice = services.reduce((sum, service) => sum + parseFloat(service.price), 0);
    const totalDuration = services.reduce((sum, service) => sum + service.duration, 0);

    // Create bookings for each service
    const bookings = [];
    for (const service of services) {
      const booking = await Booking.create({
        userId: req.user.id,
        serviceId: service.id,
        date,
        time,
        notes,
        totalPrice: service.price,
        totalDuration: service.duration,
        status: 'pending'
      });

      bookings.push(booking);
    }

    // Send confirmation email
    try {
      await sendEmail(req.user.email, 'bookingConfirmation', {
        ...bookings[0].toJSON(),
        service: services[0],
        totalPrice,
        totalDuration
      }, req.user);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
    }

    res.status(201).json({
      message: 'Booking created successfully',
      bookings,
      totalPrice,
      totalDuration
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Update booking status (admin/stylist only)
router.put('/:id/status', stylistAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user' },
        { model: Service, as: 'service' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    await booking.update({ status });

    // Send notification email for status changes
    if (['confirmed', 'cancelled'].includes(status)) {
      try {
        const template = status === 'confirmed' ? 'bookingConfirmation' : 'bookingCancellation';
        await sendEmail(booking.user.email, template, booking, booking.user);
      } catch (emailError) {
        console.error('Failed to send status update email:', emailError);
      }
    }

    res.json({
      message: 'Booking status updated successfully',
      booking
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
});

// Cancel booking (user can cancel their own bookings)
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Check if user has permission to cancel this booking
    if (req.user.role === 'client' && booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Check if booking can be cancelled (not completed or already cancelled)
    if (['completed', 'cancelled'].includes(booking.status)) {
      return res.status(400).json({ error: 'Booking cannot be cancelled' });
    }

    await booking.update({ status: 'cancelled' });

    res.json({
      message: 'Booking cancelled successfully',
      booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

// Get available time slots for a date
router.get('/available-slots/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const { duration = 60 } = req.query; // Default 60 minutes

    // Define business hours (9 AM to 6 PM)
    const businessHours = {
      start: '09:00',
      end: '18:00'
    };

    // Generate time slots
    const slots = [];
    let currentTime = new Date(`2000-01-01 ${businessHours.start}`);
    const endTime = new Date(`2000-01-01 ${businessHours.end}`);

    while (currentTime < endTime) {
      const timeString = currentTime.toTimeString().slice(0, 5);
      
      // Check if slot is available
      const existingBooking = await Booking.findOne({
        where: { 
          date, 
          time: timeString,
          status: ['pending', 'confirmed']
        }
      });

      slots.push({
        time: timeString,
        available: !existingBooking
      });

      // Move to next slot (30-minute intervals)
      currentTime.setMinutes(currentTime.getMinutes() + 30);
    }

    res.json({ slots });
  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({ error: 'Failed to get available slots' });
  }
});

module.exports = router;
