const express = require('express');
const { Service } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all services (public)
router.get('/', async (req, res) => {
  try {
    const { category, active } = req.query;
    const whereClause = {};

    if (category) whereClause.category = category;
    if (active !== undefined) whereClause.isActive = active === 'true';

    const services = await Service.findAll({
      where: whereClause,
      order: [['sortOrder', 'ASC'], ['name', 'ASC']]
    });

    res.json({ services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to get services' });
  }
});

// Get service by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    res.json({ service });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ error: 'Failed to get service' });
  }
});

// Create service (admin only)
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, description, category, price, duration, imageUrl, sortOrder } = req.body;

    if (!name || !category || !price || !duration) {
      return res.status(400).json({ error: 'Name, category, price, and duration are required' });
    }

    const service = await Service.create({
      name,
      description,
      category,
      price,
      duration,
      imageUrl,
      sortOrder: sortOrder || 0,
      isActive: true
    });

    res.status(201).json({
      message: 'Service created successfully',
      service
    });
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// Update service (admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    const updates = req.body;
    await service.update(updates);

    res.json({
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// Delete service (admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    await service.destroy();

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

// Get service categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Service.findAll({
      attributes: [[Service.sequelize.fn('DISTINCT', Service.sequelize.col('category')), 'category']],
      raw: true
    });

    const categoryList = categories.map(cat => cat.category);
    res.json({ categories: categoryList });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to get categories' });
  }
});

module.exports = router;
