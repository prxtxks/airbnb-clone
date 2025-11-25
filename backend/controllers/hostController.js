const Property = require('../models/Property');
const Booking = require('../models/Booking');

exports.getHostProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ host: req.user._id })
      .populate('host', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

exports.getHostBookings = async (req, res, next) => {
  try {
    const properties = await Property.find({ host: req.user._id });
    const propertyIds = properties.map(p => p._id);

    const bookings = await Booking.find({ property: { $in: propertyIds } })
      .populate('property', 'title images')
      .populate('guest', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

exports.getHostStats = async (req, res, next) => {
  try {
    const properties = await Property.find({ host: req.user._id });
    const propertyIds = properties.map(p => p._id);

    const bookings = await Booking.find({ property: { $in: propertyIds } });
    const totalRevenue = bookings
      .filter(b => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const stats = {
      totalProperties: properties.length,
      totalBookings: bookings.length,
      totalRevenue,
      averageRating: properties.reduce((sum, p) => sum + (p.rating || 0), 0) / properties.length || 0,
    };

    res.json({
      success: true,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

