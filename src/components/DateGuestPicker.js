import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

const DateGuestPicker = ({ onFiltersChange, initialFilters = {} }) => {
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [checkIn, setCheckIn] = useState(initialFilters.checkIn || new Date());
  const [checkOut, setCheckOut] = useState(
    initialFilters.checkOut || new Date(Date.now() + 86400000)
  );
  const [adults, setAdults] = useState(initialFilters.adults || 1);
  const [children, setChildren] = useState(initialFilters.children || 0);
  const [infants, setInfants] = useState(initialFilters.infants || 0);

  const totalGuests = adults + children + infants;

  const handleFilterChange = () => {
    if (onFiltersChange) {
      onFiltersChange({
        checkIn,
        checkOut,
        adults,
        children,
        infants,
        guests: totalGuests,
      });
    }
  };

  const handleCheckInChange = (event, date) => {
    setShowCheckInPicker(false);
    if (date) {
      setCheckIn(date);
      // Auto-set checkout to day after if before check-in
      if (checkOut <= date) {
        const nextDay = new Date(date);
        nextDay.setDate(nextDay.getDate() + 1);
        setCheckOut(nextDay);
      }
      handleFilterChange();
    }
  };

  const handleCheckOutChange = (event, date) => {
    setShowCheckOutPicker(false);
    if (date && date > checkIn) {
      setCheckOut(date);
      handleFilterChange();
    }
  };

  const handleGuestChange = () => {
    handleFilterChange();
  };

  const clearFilters = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setCheckIn(today);
    setCheckOut(tomorrow);
    setAdults(1);
    setChildren(0);
    setInfants(0);
    if (onFiltersChange) {
      onFiltersChange({
        checkIn: today,
        checkOut: tomorrow,
        adults: 1,
        children: 0,
        infants: 0,
        guests: 1,
      });
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowCheckInPicker(true)}
        >
          <Ionicons name="calendar-outline" size={16} color="#222222" />
          <Text style={styles.filterText}>
            {format(checkIn, 'MMM dd')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowCheckOutPicker(true)}
        >
          <Ionicons name="calendar-outline" size={16} color="#222222" />
          <Text style={styles.filterText}>
            {format(checkOut, 'MMM dd')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowGuestPicker(true)}
        >
          <Ionicons name="people-outline" size={16} color="#222222" />
          <Text style={styles.filterText}>
            {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
          </Text>
        </TouchableOpacity>

        {(checkIn.getTime() !== new Date().setHours(0, 0, 0, 0) ||
          totalGuests > 1) && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearFilters}
          >
            <Ionicons name="close-circle" size={16} color="#717171" />
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {showCheckInPicker && (
        <DateTimePicker
          value={checkIn}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={new Date()}
          onChange={handleCheckInChange}
        />
      )}

      {showCheckOutPicker && (
        <DateTimePicker
          value={checkOut}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={new Date(checkIn.getTime() + 86400000)}
          onChange={handleCheckOutChange}
        />
      )}

      <Modal
        visible={showGuestPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowGuestPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Guests</Text>
              <TouchableOpacity onPress={() => setShowGuestPicker(false)}>
                <Ionicons name="close" size={24} color="#222222" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.guestOptions}>
              <View style={styles.guestRow}>
                <View>
                  <Text style={styles.guestLabel}>Adults</Text>
                  <Text style={styles.guestSubtext}>Ages 13+</Text>
                </View>
                <View style={styles.counter}>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      if (adults > 1) {
                        setAdults(adults - 1);
                        handleGuestChange();
                      }
                    }}
                    disabled={adults <= 1}
                  >
                    <Ionicons
                      name="remove-circle-outline"
                      size={24}
                      color={adults <= 1 ? '#CCCCCC' : '#222222'}
                    />
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{adults}</Text>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      setAdults(adults + 1);
                      handleGuestChange();
                    }}
                  >
                    <Ionicons name="add-circle-outline" size={24} color="#222222" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.guestRow}>
                <View>
                  <Text style={styles.guestLabel}>Children</Text>
                  <Text style={styles.guestSubtext}>Ages 2-12</Text>
                </View>
                <View style={styles.counter}>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      if (children > 0) {
                        setChildren(children - 1);
                        handleGuestChange();
                      }
                    }}
                    disabled={children <= 0}
                  >
                    <Ionicons
                      name="remove-circle-outline"
                      size={24}
                      color={children <= 0 ? '#CCCCCC' : '#222222'}
                    />
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{children}</Text>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      setChildren(children + 1);
                      handleGuestChange();
                    }}
                  >
                    <Ionicons name="add-circle-outline" size={24} color="#222222" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.guestRow}>
                <View>
                  <Text style={styles.guestLabel}>Infants</Text>
                  <Text style={styles.guestSubtext}>Under 2</Text>
                </View>
                <View style={styles.counter}>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      if (infants > 0) {
                        setInfants(infants - 1);
                        handleGuestChange();
                      }
                    }}
                    disabled={infants <= 0}
                  >
                    <Ionicons
                      name="remove-circle-outline"
                      size={24}
                      color={infants <= 0 ? '#CCCCCC' : '#222222'}
                    />
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{infants}</Text>
                  <TouchableOpacity
                    style={styles.counterButton}
                    onPress={() => {
                      setInfants(infants + 1);
                      handleGuestChange();
                    }}
                  >
                    <Ionicons name="add-circle-outline" size={24} color="#222222" />
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.doneButton}
              onPress={() => setShowGuestPicker(false)}
            >
              <Text style={styles.doneButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
    paddingVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 30,
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginRight: 8,
    minHeight: 44,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
    marginLeft: 6,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginLeft: 8,
  },
  clearText: {
    fontSize: 14,
    color: '#717171',
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  guestOptions: {
    padding: 20,
  },
  guestRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  guestLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 4,
  },
  guestSubtext: {
    fontSize: 14,
    color: '#717171',
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    padding: 4,
  },
  counterValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222222',
    marginHorizontal: 20,
    minWidth: 30,
    textAlign: 'center',
  },
  doneButton: {
    backgroundColor: '#222222',
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DateGuestPicker;

