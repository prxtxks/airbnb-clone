import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FiltersModal = ({ visible, onClose, onApply, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    minPrice: initialFilters.minPrice || '',
    maxPrice: initialFilters.maxPrice || '',
    smokingAllowed: initialFilters.smokingAllowed || false,
    petsAllowed: initialFilters.petsAllowed || false,
    hotTub: initialFilters.hotTub || false,
    wifi: initialFilters.wifi || false,
    parking: initialFilters.parking || false,
    pool: initialFilters.pool || false,
    kitchen: initialFilters.kitchen || false,
    airConditioning: initialFilters.airConditioning || false,
    heating: initialFilters.heating || false,
    washer: initialFilters.washer || false,
    dryer: initialFilters.dryer || false,
  });

  const handleApply = () => {
    const amenities = [];
    if (filters.hotTub) amenities.push('Hot Tub');
    if (filters.wifi) amenities.push('WiFi');
    if (filters.parking) amenities.push('Parking');
    if (filters.pool) amenities.push('Pool');
    if (filters.kitchen) amenities.push('Kitchen');
    if (filters.airConditioning) amenities.push('Air Conditioning');
    if (filters.heating) amenities.push('Heating');
    if (filters.washer) amenities.push('Washer');
    if (filters.dryer) amenities.push('Dryer');

    onApply({
      minPrice: filters.minPrice ? Number(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
      smokingAllowed: filters.smokingAllowed,
      petsAllowed: filters.petsAllowed,
      amenities: amenities.length > 0 ? amenities : null,
    });
    onClose();
  };

  const handleReset = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      smokingAllowed: false,
      petsAllowed: false,
      hotTub: false,
      wifi: false,
      parking: false,
      pool: false,
      kitchen: false,
      airConditioning: false,
      heating: false,
      washer: false,
      dryer: false,
    });
  };

  const FilterRow = ({ label, value, onValueChange, icon }) => (
    <View style={styles.filterRow}>
      <View style={styles.filterRowLeft}>
        {icon && <Ionicons name={icon} size={20} color="#222222" style={styles.filterIcon} />}
        <Text style={styles.filterLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#DDDDDD', true: '#222222' }}
        thumbColor="#fff"
      />
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#222222" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.filtersContent} showsVerticalScrollIndicator={false}>
            {/* Price Range */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.priceInputs}>
                <View style={styles.priceInput}>
                  <Text style={styles.priceLabel}>Min</Text>
                  <View style={styles.priceInputContainer}>
                    <Text style={styles.currency}>$</Text>
                    <TextInput
                      style={styles.priceTextInput}
                      placeholder="0"
                      value={filters.minPrice.toString()}
                      onChangeText={(text) =>
                        setFilters({ ...filters, minPrice: text.replace(/[^0-9]/g, '') })
                      }
                      keyboardType="numeric"
                    />
                  </View>
                </View>
                <View style={styles.priceInput}>
                  <Text style={styles.priceLabel}>Max</Text>
                  <View style={styles.priceInputContainer}>
                    <Text style={styles.currency}>$</Text>
                    <TextInput
                      style={styles.priceTextInput}
                      placeholder="1000"
                      value={filters.maxPrice.toString()}
                      onChangeText={(text) =>
                        setFilters({ ...filters, maxPrice: text.replace(/[^0-9]/g, '') })
                      }
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Policies */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Policies</Text>
              <FilterRow
                label="Smoking Allowed"
                value={filters.smokingAllowed}
                onValueChange={(value) =>
                  setFilters({ ...filters, smokingAllowed: value })
                }
                icon="cigarette-outline"
              />
              <FilterRow
                label="Pets Allowed"
                value={filters.petsAllowed}
                onValueChange={(value) =>
                  setFilters({ ...filters, petsAllowed: value })
                }
                icon="paw-outline"
              />
            </View>

            {/* Amenities */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Amenities</Text>
              <FilterRow
                label="Hot Tub"
                value={filters.hotTub}
                onValueChange={(value) => setFilters({ ...filters, hotTub: value })}
                icon="water-outline"
              />
              <FilterRow
                label="WiFi"
                value={filters.wifi}
                onValueChange={(value) => setFilters({ ...filters, wifi: value })}
                icon="wifi-outline"
              />
              <FilterRow
                label="Parking"
                value={filters.parking}
                onValueChange={(value) => setFilters({ ...filters, parking: value })}
                icon="car-outline"
              />
              <FilterRow
                label="Pool"
                value={filters.pool}
                onValueChange={(value) => setFilters({ ...filters, pool: value })}
                icon="water-outline"
              />
              <FilterRow
                label="Kitchen"
                value={filters.kitchen}
                onValueChange={(value) => setFilters({ ...filters, kitchen: value })}
                icon="restaurant-outline"
              />
              <FilterRow
                label="Air Conditioning"
                value={filters.airConditioning}
                onValueChange={(value) =>
                  setFilters({ ...filters, airConditioning: value })
                }
                icon="snow-outline"
              />
              <FilterRow
                label="Heating"
                value={filters.heating}
                onValueChange={(value) => setFilters({ ...filters, heating: value })}
                icon="flame-outline"
              />
              <FilterRow
                label="Washer"
                value={filters.washer}
                onValueChange={(value) => setFilters({ ...filters, washer: value })}
                icon="shirt-outline"
              />
              <FilterRow
                label="Dryer"
                value={filters.dryer}
                onValueChange={(value) => setFilters({ ...filters, dryer: value })}
                icon="shirt-outline"
              />
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={styles.clearButton} onPress={handleReset}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyButtonText}>Show Results</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  resetText: {
    fontSize: 16,
    color: '#222222',
    fontWeight: '600',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },
  filtersContent: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 16,
  },
  priceInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceInput: {
    flex: 1,
    marginRight: 10,
  },
  priceLabel: {
    fontSize: 14,
    color: '#717171',
    marginBottom: 8,
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#F7F7F7',
  },
  currency: {
    fontSize: 16,
    color: '#717171',
    marginRight: 4,
  },
  priceTextInput: {
    flex: 1,
    fontSize: 16,
    color: '#222222',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  filterRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  filterIcon: {
    marginRight: 12,
  },
  filterLabel: {
    fontSize: 16,
    color: '#222222',
    fontWeight: '500',
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#222222',
    alignItems: 'center',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#222222',
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default FiltersModal;

