const express = require('express');
const { User, Booking, Service, Contact, Payment } = require('../models');
const { adminAuth } = require('../middleware/auth');
const { sendEmail } = require('../utils/email');

const router = express.Router();

// Dashboard overview
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    // Get counts
    const totalUsers = await User.count({ where: { role: 'client' } });
    const totalBookings = await Booking.count();
    const totalServices = await Service.count({ where: { isActive: true } });
    const totalContacts = await Contact.count();
    const totalPayments = await Payment.count({ where: { status: 'succeeded' } });

    // Get recent bookings
    const recentBookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: ['name', 'email'] },
        { model: Service, as: 'service', attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    // Get recent contacts
    const recentContacts = await Contact.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    // Get booking statistics by status
    const bookingStats = await Booking.findAll({
      attributes: [
        'status',
        [Booking.sequelize.fn('COUNT', Booking.sequelize.col('id')), 'count']
      ],
      group: ['status'],
      raw: true
    });

    // Get revenue statistics
    const totalRevenue = await Payment.sum('amount', {
      where: { status: 'succeeded' }
    });

    const monthlyRevenue = await Payment.sum('amount', {
      where: {
        status: 'succeeded',
        createdAt: {
          [Booking.sequelize.Op.gte]: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        }
      }
    });

    res.json({
      overview: {
        totalUsers,
        totalBookings,
        totalServices,
        totalContacts,
        totalPayments,
        totalRevenue: totalRevenue || 0,
        monthlyRevenue: monthlyRevenue || 0
      },
      recentBookings,
      recentContacts,
      bookingStats,
      revenue: {
        total: totalRevenue || 0,
        monthly: monthlyRevenue || 0
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Failed to get dashboard data' });
  }
});

// User management
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, role, active } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {};
    if (role) whereClause.role = role;
    if (active !== undefined) whereClause.isActive = active === 'true';

    const users = await User.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      users: users.rows,
      total: users.count,
      pages: Math.ceil(users.count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

// Update user status
router.put('/users/:id/status', adminAuth, async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await user.update({ isActive });

    res.json({
      message: 'User status updated successfully',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ error: 'Failed to update user status' });
  }
});

// Send reminder emails
router.post('/send-reminders', adminAuth, async (req, res) => {
  try {
    const { date } = req.body;
    const targetDate = date || new Date().toISOString().split('T')[0];

    // Get bookings for the specified date
    const bookings = await Booking.findAll({
      where: {
        date: targetDate,
        status: ['pending', 'confirmed'],
        reminderSent: false
      },
      include: [
        { model: User, as: 'user' },
        { model: Service, as: 'service' }
      ]
    });

    let sentCount = 0;
    let failedCount = 0;

    for (const booking of bookings) {
      try {
        await sendEmail(booking.user.email, 'bookingReminder', booking, booking.user);
        await booking.update({ reminderSent: true });
        sentCount++;
      } catch (error) {
        console.error(`Failed to send reminder for booking ${booking.id}:`, error);
        failedCount++;
      }
    }

    res.json({
      message: 'Reminder emails processed',
      sent: sentCount,
      failed: failedCount,
      total: bookings.length
    });
  } catch (error) {
    console.error('Send reminders error:', error);
    res.status(500).json({ error: 'Failed to send reminders' });
  }
});

// Get booking analytics
router.get('/analytics/bookings', adminAuth, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const whereClause = {};

    if (startDate && endDate) {
      whereClause.createdAt = {
        [Booking.sequelize.Op.between]: [startDate, endDate]
      };
    }

    // Bookings by status
    const bookingsByStatus = await Booking.findAll({
      attributes: [
        'status',
        [Booking.sequelize.fn('COUNT', Booking.sequelize.col('id')), 'count']
      ],
      where: whereClause,
      group: ['status'],
      raw: true
    });

    // Bookings by service
    const bookingsByService = await Booking.findAll({
      attributes: [
        [Booking.sequelize.col('service.name'), 'serviceName'],
        [Booking.sequelize.fn('COUNT', Booking.sequelize.col('Booking.id')), 'count']
      ],
      where: whereClause,
      include: [
        { model: Service, as: 'service', attributes: [] }
      ],
      group: ['service.name'],
      raw: true
    });

    // Daily bookings for the last 30 days
    const dailyBookings = await Booking.findAll({
      attributes: [
        [Booking.sequelize.fn('DATE', Booking.sequelize.col('createdAt')), 'date'],
        [Booking.sequelize.fn('COUNT', Booking.sequelize.col('id')), 'count']
      ],
      where: {
        createdAt: {
          [Booking.sequelize.Op.gte]: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        }
      },
      group: [Booking.sequelize.fn('DATE', Booking.sequelize.col('createdAt'))],
      order: [[Booking.sequelize.fn('DATE', Booking.sequelize.col('createdAt')), 'ASC']],
      raw: true
    });

    res.json({
      bookingsByStatus,
      bookingsByService,
      dailyBookings
    });
  } catch (error) {
    console.error('Get booking analytics error:', error);
    res.status(500).json({ error: 'Failed to get booking analytics' });
  }
});

// Get revenue analytics
router.get('/analytics/revenue', adminAuth, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const whereClause = { status: 'succeeded' };

    if (startDate && endDate) {
      whereClause.createdAt = {
        [Payment.sequelize.Op.between]: [startDate, endDate]
      };
    }

    // Total revenue
    const totalRevenue = await Payment.sum('amount', { where: whereClause });

    // Revenue by month
    const monthlyRevenue = await Payment.findAll({
      attributes: [
        [Payment.sequelize.fn('DATE_TRUNC', 'month', Payment.sequelize.col('createdAt')), 'month'],
        [Payment.sequelize.fn('SUM', Payment.sequelize.col('amount')), 'revenue']
      ],
      where: whereClause,
      group: [Payment.sequelize.fn('DATE_TRUNC', 'month', Payment.sequelize.col('createdAt'))],
      order: [[Payment.sequelize.fn('DATE_TRUNC', 'month', Payment.sequelize.col('createdAt')), 'ASC']],
      raw: true
    });

    // Payment methods
    const paymentMethods = await Payment.findAll({
      attributes: [
        'paymentMethod',
        [Payment.sequelize.fn('COUNT', Payment.sequelize.col('id')), 'count'],
        [Payment.sequelize.fn('SUM', Payment.sequelize.col('amount')), 'total']
      ],
      where: whereClause,
      group: ['paymentMethod'],
      raw: true
    });

    res.json({
      totalRevenue: totalRevenue || 0,
      monthlyRevenue,
      paymentMethods
    });
  } catch (error) {
    console.error('Get revenue analytics error:', error);
    res.status(500).json({ error: 'Failed to get revenue analytics' });
  }
});

// System settings
router.get('/settings', adminAuth, async (req, res) => {
  try {
    // Get system statistics
    const stats = {
      totalUsers: await User.count(),
      totalBookings: await Booking.count(),
      totalServices: await Service.count(),
      totalContacts: await Contact.count(),
      totalPayments: await Payment.count(),
      databaseSize: 'N/A', // Would need database-specific queries
      lastBackup: 'N/A' // Would need backup system integration
    };

    res.json({ stats });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to get settings' });
  }
});

module.exports = router;
