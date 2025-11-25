const Property = require('../models/Property');

exports.getAllProperties = async (req, res, next) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      guests,
      city,
      hostId,
      checkIn,
      checkOut,
      amenities,
      smoking,
      pets,
    } = req.query;

    const query = { isAvailable: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (guests) {
      query.guests = { $gte: Number(guests) };
    }

    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }

    if (hostId) {
      query.host = hostId;
    }

    // Filter by amenities
    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      query.amenities = { $in: amenityList };
    }

    // Filter by smoking policy
    if (smoking !== undefined) {
      query.smokingAllowed = smoking === 'true';
    }

    // Filter by pets
    if (pets !== undefined) {
      query.petsAllowed = pets === 'true';
    }

    let properties = await Property.find(query)
      .populate('host', 'name email avatar')
      .sort({ createdAt: -1 });

    // Filter by availability dates if provided
    if (checkIn && checkOut) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);
      
      // Get all bookings that overlap with the requested dates
      const Booking = require('../models/Booking');
      const overlappingBookings = await Booking.find({
        status: { $in: ['pending', 'confirmed'] },
        $or: [
          {
            checkIn: { $lte: checkOutDate },
            checkOut: { $gte: checkInDate },
          },
        ],
      });

      const bookedPropertyIds = overlappingBookings.map((b) => b.property.toString());
      
      // Filter out properties that have overlapping bookings
      properties = properties.filter(
        (p) => !bookedPropertyIds.includes(p._id.toString())
      );
    }

    res.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('host', 'name email avatar phone role');

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Fetch reviews separately
    const Review = require('../models/Review');
    const reviews = await Review.find({ property: req.params.id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(10);

    // Add reviews to property object
    const propertyWithReviews = property.toObject();
    propertyWithReviews.reviews = reviews;

    res.json({
      success: true,
      property: propertyWithReviews,
    });
  } catch (error) {
    next(error);
  }
};

exports.createProperty = async (req, res, next) => {
  try {
    req.body.host = req.user._id;
    const property = await Property.create(req.body);

    res.status(201).json({
      success: true,
      property,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProperty = async (req, res, next) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this property' });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      property,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this property' });
    }

    await property.deleteOne();

    res.json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

exports.searchProperties = async (req, res, next) => {
  try {
    const { q, minPrice, maxPrice, smoking, pets, amenities } = req.query;
    
    if (!q || q.trim() === '') {
      return res.json({
        success: true,
        count: 0,
        properties: [],
      });
    }

    // Create case-insensitive regex for partial matching
    const searchRegex = new RegExp(q.trim(), 'i');

    // Build base query for text search
    const searchQuery = {
      $or: [
        { title: searchRegex },
        { description: searchRegex },
        { 'location.address': searchRegex },
        { 'location.city': searchRegex },
        { 'location.state': searchRegex },
        { 'location.country': searchRegex },
        { 'location.zipCode': searchRegex },
        { category: searchRegex },
      ],
      isAvailable: true,
    };

    // Add price filters
    if (minPrice || maxPrice) {
      searchQuery.price = {};
      if (minPrice) searchQuery.price.$gte = Number(minPrice);
      if (maxPrice) searchQuery.price.$lte = Number(maxPrice);
    }

    // Add smoking filter
    if (smoking !== undefined) {
      searchQuery.smokingAllowed = smoking === 'true';
    }

    // Add pets filter
    if (pets !== undefined) {
      searchQuery.petsAllowed = pets === 'true';
    }

    // Add amenities filter
    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      searchQuery.amenities = { $in: amenityList };
    }

    // Search in multiple fields: title, description, location fields
    const properties = await Property.find(searchQuery)
      .populate('host', 'name email avatar')
      .sort({ rating: -1, createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

