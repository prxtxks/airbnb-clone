import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import { formatLocation } from '../utils/helpers';

const BookingCard = ({ booking }) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: booking.property.images?.[0] || booking.property.image || 'https://via.placeholder.com/400' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{booking.property.title}</Text>
        <Text style={styles.location}>
          {formatLocation(booking.property.location)}
        </Text>
        <View style={styles.dates}>
          <Text style={styles.dateLabel}>
            {format(new Date(booking.checkIn), 'MMM dd')} -{' '}
            {format(new Date(booking.checkOut), 'MMM dd, yyyy')}
          </Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.status}>{booking.status}</Text>
          <Text style={styles.total}>${booking.totalAmount}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  dates: {
    marginBottom: 8,
  },
  dateLabel: {
    fontSize: 14,
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    color: '#666',
    textTransform: 'capitalize',
  },
  total: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF5A5F',
  },
});

export default BookingCard;

