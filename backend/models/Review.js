const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: [true, 'Please provide a comment'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// One review per booking
reviewSchema.index({ booking: 1 }, { unique: true });

// Update property rating when review is created/updated
reviewSchema.statics.calculateAverageRating = async function (propertyId) {
  const stats = await this.aggregate([
    {
      $match: { property: propertyId },
    },
    {
      $group: {
        _id: '$property',
        numReviews: { $sum: 1 },
        avgRating: { $avg: '$rating' },
      },
    },
  ]);

  try {
    const Property = mongoose.model('Property');
    await Property.findByIdAndUpdate(propertyId, {
      rating: stats[0]?.avgRating || 0,
      numReviews: stats[0]?.numReviews || 0,
    });
  } catch (error) {
    console.error(error);
  }
};

reviewSchema.post('save', function () {
  this.constructor.calculateAverageRating(this.property);
});

reviewSchema.post('remove', function () {
  this.constructor.calculateAverageRating(this.property);
});

module.exports = mongoose.model('Review', reviewSchema);

