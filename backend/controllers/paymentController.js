const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Booking = require('../models/Booking');
const stripeService = require('../utils/stripeService');

exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { bookingId, amount } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.guest.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        bookingId: bookingId.toString(),
      },
    });

    booking.paymentIntentId = paymentIntent.id;
    await booking.save();

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    next(error);
  }
};

exports.confirmPayment = async (req, res, next) => {
  try {
    const { paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ message: 'Payment not completed' });
    }

    const booking = await Booking.findOne({ paymentIntentId });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.paymentStatus = 'paid';
    booking.status = 'confirmed';
    await booking.save();

    res.json({
      success: true,
      message: 'Payment confirmed successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPaymentHistory = async (req, res, next) => {
  try {
    const bookings = await Booking.find({
      guest: req.user._id,
      paymentStatus: 'paid',
    })
      .populate('property', 'title images')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      payments: bookings,
    });
  } catch (error) {
    next(error);
  }
};

exports.processRefund = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.paymentStatus !== 'paid') {
      return res.status(400).json({ message: 'No payment to refund' });
    }

    if (booking.paymentIntentId) {
      const refund = await stripe.refunds.create({
        payment_intent: booking.paymentIntentId,
      });

      booking.paymentStatus = 'refunded';
      booking.status = 'cancelled';
      await booking.save();

      res.json({
        success: true,
        message: 'Refund processed successfully',
        refund,
      });
    } else {
      return res.status(400).json({ message: 'No payment intent found' });
    }
  } catch (error) {
    next(error);
  }
};

