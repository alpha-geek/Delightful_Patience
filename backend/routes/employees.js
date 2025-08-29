const express = require('express');
const { Employee, Booking, Service, EmployeeEarnings } = require('../models');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all employees (admin only)
router.get('/', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, position, active } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {};
    if (position) whereClause.position = position;
    if (active !== undefined) whereClause.isActive = active === 'true';

    const employees = await Employee.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Booking,
          as: 'bookings',
          include: [
            { model: Service, as: 'service', attributes: ['name', 'price'] }
          ],
          where: { status: 'completed' },
          required: false
        }
      ],
      order: [['name', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      employees: employees.rows,
      total: employees.count,
      pages: Math.ceil(employees.count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({ error: 'Failed to get employees' });
  }
});

// Get single employee
router.get('/:id', adminAuth, async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: [
        {
          model: Booking,
          as: 'bookings',
          include: [
            { model: Service, as: 'service', attributes: ['name', 'price', 'duration'] },
            { model: User, as: 'user', attributes: ['name', 'email'] }
          ],
          order: [['date', 'DESC']]
        },
        {
          model: EmployeeEarnings,
          as: 'earnings',
          order: [['year', 'DESC'], ['month', 'DESC']]
        }
      ]
    });

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json({ employee });
  } catch (error) {
    console.error('Get employee error:', error);
    res.status(500).json({ error: 'Failed to get employee' });
  }
});

// Create new employee
router.post('/', adminAuth, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      position,
      specialization,
      commissionRate,
      hourlyRate,
      hireDate,
      notes
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const employee = await Employee.create({
      name,
      email,
      phone,
      position: position || 'stylist',
      specialization,
      commissionRate: commissionRate || 25.00,
      hourlyRate: hourlyRate || 0.00,
      hireDate: hireDate || new Date(),
      notes,
      isActive: true
    });

    res.status(201).json({
      message: 'Employee created successfully',
      employee
    });
  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

// Update employee
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const updates = req.body;
    await employee.update(updates);

    res.json({
      message: 'Employee updated successfully',
      employee
    });
  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

// Delete employee
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const employee = await Employee.findByPk(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    // Check if employee has active bookings
    const activeBookings = await Booking.count({
      where: { 
        employeeId: employee.id,
        status: ['pending', 'confirmed']
      }
    });

    if (activeBookings > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete employee with active bookings. Please reassign or cancel bookings first.' 
      });
    }

    await employee.destroy();

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

// Assign employee to booking
router.post('/:id/assign-booking', adminAuth, async (req, res) => {
  try {
    const { bookingId } = req.body;
    const employee = await Employee.findByPk(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const booking = await Booking.findByPk(bookingId);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    await booking.update({ employeeId: employee.id });

    res.json({
      message: 'Employee assigned to booking successfully',
      booking
    });
  } catch (error) {
    console.error('Assign employee error:', error);
    res.status(500).json({ error: 'Failed to assign employee' });
  }
});

// Calculate employee earnings for a month
router.post('/:id/calculate-earnings', adminAuth, async (req, res) => {
  try {
    const { month, year } = req.body;
    const employee = await Employee.findByPk(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    // Get all completed bookings for the employee in the specified month
    const bookings = await Booking.findAll({
      where: {
        employeeId: employee.id,
        status: 'completed',
        date: {
          [Booking.sequelize.Op.between]: [
            new Date(year, month - 1, 1),
            new Date(year, month, 0)
          ]
        }
      },
      include: [
        { model: Service, as: 'service', attributes: ['name', 'price', 'duration'] }
      ]
    });

    // Calculate earnings
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, booking) => sum + parseFloat(booking.totalPrice), 0);
    const totalHours = bookings.reduce((sum, booking) => sum + (booking.service?.duration || 0) / 60, 0);
    
    const commissionEarnings = (totalRevenue * parseFloat(employee.commissionRate)) / 100;
    const hourlyEarnings = totalHours * parseFloat(employee.hourlyRate);
    const totalEarnings = commissionEarnings + hourlyEarnings;

    // Create or update earnings record
    const [earnings, created] = await EmployeeEarnings.findOrCreate({
      where: {
        employeeId: employee.id,
        month: parseInt(month),
        year: parseInt(year)
      },
      defaults: {
        totalBookings,
        totalRevenue,
        totalHours,
        commissionEarnings,
        hourlyEarnings,
        totalEarnings,
        status: 'calculated'
      }
    });

    if (!created) {
      await earnings.update({
        totalBookings,
        totalRevenue,
        totalHours,
        commissionEarnings,
        hourlyEarnings,
        totalEarnings,
        status: 'calculated'
      });
    }

    res.json({
      message: 'Earnings calculated successfully',
      earnings,
      summary: {
        totalBookings,
        totalRevenue,
        totalHours,
        commissionEarnings,
        hourlyEarnings,
        totalEarnings
      }
    });
  } catch (error) {
    console.error('Calculate earnings error:', error);
    res.status(500).json({ error: 'Failed to calculate earnings' });
  }
});

// Get employee earnings
router.get('/:id/earnings', adminAuth, async (req, res) => {
  try {
    const { month, year } = req.query;
    const employee = await Employee.findByPk(req.params.id);

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const whereClause = { employeeId: employee.id };
    if (month && year) {
      whereClause.month = parseInt(month);
      whereClause.year = parseInt(year);
    }

    const earnings = await EmployeeEarnings.findAll({
      where: whereClause,
      order: [['year', 'DESC'], ['month', 'DESC']]
    });

    res.json({ earnings });
  } catch (error) {
    console.error('Get earnings error:', error);
    res.status(500).json({ error: 'Failed to get earnings' });
  }
});

// Mark earnings as paid
router.put('/earnings/:id/pay', adminAuth, async (req, res) => {
  try {
    const earnings = await EmployeeEarnings.findByPk(req.params.id);

    if (!earnings) {
      return res.status(404).json({ error: 'Earnings record not found' });
    }

    await earnings.update({
      status: 'paid',
      paidDate: new Date()
    });

    res.json({
      message: 'Earnings marked as paid successfully',
      earnings
    });
  } catch (error) {
    console.error('Mark earnings paid error:', error);
    res.status(500).json({ error: 'Failed to mark earnings as paid' });
  }
});

module.exports = router;
