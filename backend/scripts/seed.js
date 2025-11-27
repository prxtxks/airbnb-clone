const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Property = require('../models/Property');

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/airbnb-clone');
    console.log('Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    await User.deleteMany({});
    await Property.deleteMany({});
    console.log('Cleared existing data');

    // Create a test host user
    const host = await User.create({
      name: 'John Host',
      email: 'host@example.com',
      password: 'password123',
      role: 'host',
    });
    console.log('Created host user:', host.email);

    // Create a test guest user
    const guest = await User.create({
      name: 'Jane Guest',
      email: 'guest@example.com',
      password: 'password123',
      role: 'user',
    });
    console.log('Created guest user:', guest.email);

    // Create sample properties
    const properties = [
      {
        title: 'Beautiful Beach House',
        description: 'Stunning beachfront property with ocean views. Perfect for a relaxing getaway.',
        price: 150,
        location: {
          address: '123 Beach Road',
          city: 'Miami',
          state: 'Florida',
          country: 'USA',
          zipCode: '33139',
          latitude: 25.7617,
          longitude: -80.1918,
        },
        images: [
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        ],
        category: 'beach',
        amenities: ['WiFi', 'Pool', 'Beach Access', 'Parking', 'Kitchen'],
        bedrooms: 3,
        bathrooms: 2,
        guests: 6,
        host: host._id,
        rating: 4.5,
        numReviews: 12,
      },
      {
        title: 'Cozy Downtown Apartment',
        description: 'Modern apartment in the heart of the city. Close to restaurants and nightlife.',
        price: 85,
        location: {
          address: '456 Main Street',
          city: 'New York',
          state: 'New York',
          country: 'USA',
          zipCode: '10001',
          latitude: 40.7128,
          longitude: -74.0060,
        },
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
        ],
        category: 'apartment',
        amenities: ['WiFi', 'Air Conditioning', 'Washer/Dryer', 'Gym Access'],
        bedrooms: 1,
        bathrooms: 1,
        guests: 2,
        host: host._id,
        rating: 4.8,
        numReviews: 8,
      },
      {
        title: 'Mountain Cabin Retreat',
        description: 'Peaceful cabin surrounded by nature. Perfect for hiking and outdoor activities.',
        price: 120,
        location: {
          address: '789 Mountain View Drive',
          city: 'Aspen',
          state: 'Colorado',
          country: 'USA',
          zipCode: '81611',
          latitude: 39.1911,
          longitude: -106.8175,
        },
        images: [
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
          'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800',
        ],
        category: 'cabin',
        amenities: ['WiFi', 'Fireplace', 'Hot Tub', 'Parking', 'Kitchen'],
        bedrooms: 2,
        bathrooms: 1,
        guests: 4,
        host: host._id,
        rating: 4.7,
        numReviews: 15,
      },
    ];

    const createdProperties = await Property.insertMany(properties);
    console.log(`Created ${createdProperties.length} properties`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nTest Users:');
    console.log('Host: host@example.com / password123');
    console.log('Guest: guest@example.com / password123');
    console.log('\nYou can now test the API endpoints!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

