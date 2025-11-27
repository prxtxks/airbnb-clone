import api from './auth';

export const paymentsAPI = {
  createIntent: async (bookingId, amount) => {
    const response = await api.post('/payments/create-intent', {
      bookingId,
      amount,
    });
    return response.data;
  },

  confirmPayment: async (paymentIntentId) => {
    const response = await api.post('/payments/confirm', {
      paymentIntentId,
    });
    return response.data;
  },

  getPaymentHistory: async () => {
    const response = await api.get('/payments/history');
    return response.data;
  },

  refund: async (paymentId) => {
    const response = await api.post(`/payments/${paymentId}/refund`);
    return response.data;
  },
};

