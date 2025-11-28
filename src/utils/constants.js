// For iOS simulator, use 127.0.0.1 instead of localhost
// For physical device, use your Mac's IP address (e.g., http://192.168.1.100:3000/api)
const getApiUrl = () => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  // Use 127.0.0.1 for iOS simulator compatibility
  return 'http://127.0.0.1:3000/api';
};

export const API_URL = getApiUrl();

export const COLORS = {
  primary: '#FF5A5F',
  secondary: '#00A699',
  background: '#FFFFFF',
  text: '#333333',
  textLight: '#666666',
  border: '#E0E0E0',
  error: '#FF3B30',
  success: '#4CAF50',
};

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🏠' },
  { id: 'apartment', name: 'Apartment', icon: '🏢' },
  { id: 'house', name: 'House', icon: '🏡' },
  { id: 'villa', name: 'Villa', icon: '🏛️' },
  { id: 'cabin', name: 'Cabin', icon: '🛖' },
  { id: 'beach', name: 'Beach', icon: '🏖️' },
];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

