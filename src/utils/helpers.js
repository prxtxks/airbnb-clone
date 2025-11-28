import { format, differenceInDays, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  return format(parseISO(date), 'MMM dd, yyyy');
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  return differenceInDays(parseISO(checkOut), parseISO(checkIn));
};

export const calculateTotal = (price, nights, serviceFee = 0.1) => {
  const subtotal = price * nights;
  const fee = subtotal * serviceFee;
  return subtotal + fee;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const formatLocation = (location) => {
  if (!location) return 'Location not available';
  if (typeof location === 'string') return location;
  if (typeof location === 'object') {
    const parts = [];
    if (location.address) parts.push(location.address);
    if (location.city) parts.push(location.city);
    if (location.state) parts.push(location.state);
    return parts.filter(Boolean).join(', ') || 'Location not available';
  }
  return 'Location not available';
};

