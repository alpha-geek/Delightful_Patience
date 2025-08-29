const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { Payment, Booking, User, Service } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create payment intent
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { bookingIds } = req.body;

    if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
      return res.status(400).json({ error: 'Booking IDs are required' });
    }

    // Get bookings and verify ownership
    const bookings = await Booking.findAll({
      where: { 
        id: bookingIds,
        userId: req.user.id,
        status: ['pending', 'confirmed']
      },
      include: [
        { model: Service, as: 'service' }
      ]
    });

    if (bookings.length !== bookingIds.length) {
      return res.status(400).json({ error: 'One or more bookings not found or not accessible' });
    }

    // Calculate total amount
    const totalAmount = bookings.reduce((sum, booking) => {
      return sum + parseFloat(booking.totalPrice);
    }, 0);

    // Create payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to cents
      currency: 'zar',
      metadata: {
        userId: req.user.id,
        bookingIds: bookingIds.join(','),
        customerName: req.user.name,
        customerEmail: req.user.email
      }
    });

    // Create payment record
    const payment = await Payment.create({
      bookingId: bookings[0].id, // Link to first booking
      userId: req.user.id,
      stripePaymentIntentId: paymentIntent.id,
      amount: totalAmount,
      currency: 'zar',
      status: 'pending',
      description: `Payment for ${bookings.length} booking(s)`,
      metadata: {
        bookingIds,
        services: bookings.map(b => b.service.name).join(', ')
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentId: payment.id,
      amount: totalAmount
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

// Confirm payment (webhook)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentSuccess(event.data.object);
        break;
      case 'payment_intent.payment_failed':
        await handlePaymentFailure(event.data.object);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Handle successful payment
async function handlePaymentSuccess(paymentIntent) {
  try {
    const payment = await Payment.findOne({
      where: { stripePaymentIntentId: paymentIntent.id }
    });

    if (!payment) {
      console.error('Payment record not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update payment status
    await payment.update({
      status: 'succeeded',
      paymentMethod: paymentIntent.payment_method_types[0]
    });

    // Update booking statuses
    const bookingIds = payment.metadata?.bookingIds?.split(',') || [payment.bookingId];
    await Booking.update(
      { status: 'confirmed' },
      { where: { id: bookingIds } }
    );

    console.log(`Payment ${payment.id} processed successfully`);
  } catch (error) {
    console.error('Error handling payment success:', error);
  }
}

// Handle failed payment
async function handlePaymentFailure(paymentIntent) {
  try {
    const payment = await Payment.findOne({
      where: { stripePaymentIntentId: paymentIntent.id }
    });

    if (payment) {
      await payment.update({ status: 'failed' });
      console.log(`Payment ${payment.id} failed`);
    }
  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
}

// Get payment by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id, {
      include: [
        { model: Booking, as: 'booking' },
        { model: User, as: 'user' }
      ]
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Check if user has permission to view this payment
    if (req.user.role === 'client' && payment.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ payment });
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({ error: 'Failed to get payment' });
  }
});

// Get user's payments
router.get('/my-payments', auth, async (req, res) => {
  try {
    const payments = await Payment.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Booking, as: 'booking' }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({ payments });
  } catch (error) {
    console.error('Get user payments error:', error);
    res.status(500).json({ error: 'Failed to get payments' });
  }
});

// Get all payments (admin only)
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {};
    if (status) whereClause.status = status;

    const payments = await Payment.findAndCountAll({
      where: whereClause,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Booking, as: 'booking' }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      payments: payments.rows,
      total: payments.count,
      pages: Math.ceil(payments.count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.error('Get all payments error:', error);
    res.status(500).json({ error: 'Failed to get payments' });
  }
});

// Process refund (admin only)
router.post('/:id/refund', adminAuth, async (req, res) => {
  try {
    const { amount, reason } = req.body;
    const payment = await Payment.findByPk(req.params.id);

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    if (payment.status !== 'succeeded') {
      return res.status(400).json({ error: 'Payment must be successful to refund' });
    }

    if (payment.refunded) {
      return res.status(400).json({ error: 'Payment already refunded' });
    }

    const refundAmount = amount || payment.amount;

    // Process refund with Stripe
    const refund = await stripe.refunds.create({
      payment_intent: payment.stripePaymentIntentId,
      amount: Math.round(refundAmount * 100), // Convert to cents
      reason: 'requested_by_customer'
    });

    // Update payment record
    await payment.update({
      refunded: true,
      refundAmount: refundAmount,
      refundReason: reason || 'Admin refund'
    });

    res.json({
      message: 'Refund processed successfully',
      refund: {
        id: refund.id,
        amount: refundAmount,
        reason: reason
      }
    });
  } catch (error) {
    console.error('Process refund error:', error);
    res.status(500).json({ error: 'Failed to process refund' });
  }
});

module.exports = router;
