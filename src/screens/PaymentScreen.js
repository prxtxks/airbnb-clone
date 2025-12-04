import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Platform } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { confirmPayment } from '../store/slices/bookingSlice';

// Conditionally import Stripe only on native
let useStripe = () => null;
if (Platform.OS !== 'web') {
  try {
    const stripe = require('@stripe/stripe-react-native');
    useStripe = stripe.useStripe;
  } catch (error) {
    console.warn('Stripe not available:', error);
  }
}

const PaymentScreen = ({ navigation, route }) => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'PaymentScreen.js:20',message:'PaymentScreen rendering',data:{platform:Platform.OS,hasStripeHook:typeof useStripe==='function'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  
  const stripe = useStripe();
  const initPaymentSheet = stripe?.initPaymentSheet;
  const presentPaymentSheet = stripe?.presentPaymentSheet;
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const booking = route?.params?.booking;
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!booking) {
      Alert.alert('Error', 'No booking information available');
      return;
    }

    setLoading(true);
    try {
      // Initialize payment sheet
      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: 'Airbnb Clone',
        paymentIntentClientSecret: booking.paymentIntent,
      });

      if (initError) {
        Alert.alert('Error', initError.message);
        setLoading(false);
        return;
      }

      // Present payment sheet
      const { error: presentError } = await presentPaymentSheet();

      if (presentError) {
        Alert.alert('Error', presentError.message);
        setLoading(false);
        return;
      }

      // Confirm payment
      await dispatch(confirmPayment(booking._id));
      Alert.alert('Success', 'Payment confirmed!');
      navigation.navigate('BookingConfirmed', { bookingId: booking._id });
    } catch (error) {
      Alert.alert('Error', error.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  if (!booking) {
    return (
      <View style={styles.center}>
        <Text>No booking information available</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Payment</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Booking Summary</Text>
          <View style={styles.summaryRow}>
            <Text>Property</Text>
            <Text style={styles.summaryValue}>{booking.property?.title}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Check-in</Text>
            <Text style={styles.summaryValue}>
              {new Date(booking.checkIn).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Check-out</Text>
            <Text style={styles.summaryValue}>
              {new Date(booking.checkOut).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Guests</Text>
            <Text style={styles.summaryValue}>{booking.guests}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <View style={styles.summaryRow}>
            <Text>Subtotal</Text>
            <Text>${booking.totalAmount}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Service Fee</Text>
            <Text>${(booking.totalAmount * 0.1).toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>
              ${(booking.totalAmount * 1.1).toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handlePayment}
          disabled={loading}
        >
          <Text style={styles.payButtonText}>
            {loading ? 'Processing...' : 'Pay Now'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryValue: {
    fontWeight: '500',
  },
  totalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF5A5F',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  payButton: {
    backgroundColor: '#FF5A5F',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonDisabled: {
    opacity: 0.6,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PaymentScreen;

