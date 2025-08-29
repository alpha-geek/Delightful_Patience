const express = require('express');
const { Contact } = require('../models');
const { adminAuth } = require('../middleware/auth');
const { sendEmail } = require('../utils/email');

const router = express.Router();

// Submit contact form (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Name, email, subject, and message are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Create contact submission
    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      status: 'unread',
      priority: 'medium'
    });

    // Send notification email to admin
    try {
      await sendEmail(process.env.ADMIN_EMAIL || 'admin@delightfulpatience.com', 'contactNotification', contact);
    } catch (emailError) {
      console.error('Failed to send contact notification email:', emailError);
    }

    res.status(201).json({
      message: 'Contact form submitted successfully',
      contact: {
        id: contact.id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        createdAt: contact.createdAt
      }
    });
  } catch (error) {
    console.error('Submit contact error:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Get all contacts (admin only)
router.get('/', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, priority } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {};
    if (status) whereClause.status = status;
    if (priority) whereClause.priority = priority;

    const contacts = await Contact.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      contacts: contacts.rows,
      total: contacts.count,
      pages: Math.ceil(contacts.count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ error: 'Failed to get contacts' });
  }
});

// Get single contact (admin only)
router.get('/:id', adminAuth, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.json({ contact });
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({ error: 'Failed to get contact' });
  }
});

// Update contact status (admin only)
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status, priority } = req.body;
    const validStatuses = ['unread', 'read', 'replied', 'archived'];
    const validPriorities = ['low', 'medium', 'high'];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    const updates = {};
    if (status) updates.status = status;
    if (priority) updates.priority = priority;

    if (status === 'replied') {
      updates.responseSent = true;
      updates.responseDate = new Date();
    }

    await contact.update(updates);

    res.json({
      message: 'Contact updated successfully',
      contact
    });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Delete contact (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await contact.destroy();

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

// Get contact statistics (admin only)
router.get('/stats/overview', adminAuth, async (req, res) => {
  try {
    const totalContacts = await Contact.count();
    const unreadContacts = await Contact.count({ where: { status: 'unread' } });
    const repliedContacts = await Contact.count({ where: { status: 'replied' } });
    const highPriorityContacts = await Contact.count({ where: { priority: 'high' } });

    // Get contacts by status
    const statusStats = await Contact.findAll({
      attributes: [
        'status',
        [Contact.sequelize.fn('COUNT', Contact.sequelize.col('id')), 'count']
      ],
      group: ['status'],
      raw: true
    });

    // Get contacts by priority
    const priorityStats = await Contact.findAll({
      attributes: [
        'priority',
        [Contact.sequelize.fn('COUNT', Contact.sequelize.col('id')), 'count']
      ],
      group: ['priority'],
      raw: true
    });

    res.json({
      overview: {
        total: totalContacts,
        unread: unreadContacts,
        replied: repliedContacts,
        highPriority: highPriorityContacts
      },
      statusStats,
      priorityStats
    });
  } catch (error) {
    console.error('Get contact stats error:', error);
    res.status(500).json({ error: 'Failed to get contact statistics' });
  }
});

module.exports = router;
