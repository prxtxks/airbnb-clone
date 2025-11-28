export const validateLogin = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email format';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegister = (formData) => {
  const errors = {};

  if (!formData.name) {
    errors.name = 'Name is required';
  } else if (formData.name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateProperty = (propertyData) => {
  const errors = {};

  if (!propertyData.title) {
    errors.title = 'Title is required';
  }

  if (!propertyData.description) {
    errors.description = 'Description is required';
  }

  if (!propertyData.price) {
    errors.price = 'Price is required';
  } else if (propertyData.price <= 0) {
    errors.price = 'Price must be greater than 0';
  }

  if (!propertyData.location) {
    errors.location = 'Location is required';
  }

  if (!propertyData.images || propertyData.images.length === 0) {
    errors.images = 'At least one image is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateBooking = (bookingData) => {
  const errors = {};

  if (!bookingData.checkIn) {
    errors.checkIn = 'Check-in date is required';
  }

  if (!bookingData.checkOut) {
    errors.checkOut = 'Check-out date is required';
  }

  if (bookingData.checkIn && bookingData.checkOut) {
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    if (checkOut <= checkIn) {
      errors.checkOut = 'Check-out must be after check-in';
    }
  }

  if (!bookingData.guests || bookingData.guests < 1) {
    errors.guests = 'At least one guest is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

