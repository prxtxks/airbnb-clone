import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const categories = [
  { id: 'all', name: 'All', icon: 'home-outline', selectedIcon: 'home' },
  { id: 'apartment', name: 'Apartment', icon: 'business-outline', selectedIcon: 'business' },
  { id: 'house', name: 'House', icon: 'home-outline', selectedIcon: 'home' },
  { id: 'villa', name: 'Villa', icon: 'storefront-outline', selectedIcon: 'storefront' },
  { id: 'cabin', name: 'Cabin', icon: 'leaf-outline', selectedIcon: 'leaf' },
  { id: 'beach', name: 'Beach', icon: 'water-outline', selectedIcon: 'water' },
];

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                isSelected && styles.selectedCategory,
              ]}
              onPress={() => onSelectCategory(category.id)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.iconContainer,
                isSelected && styles.selectedIconContainer,
              ]}>
                <Ionicons
                  name={isSelected ? category.selectedIcon : category.icon}
                  size={20}
                  color={isSelected ? '#FF5A5F' : '#717171'}
                />
              </View>
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.selectedText,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
    paddingVertical: 12,
  },
  container: {
    flexGrow: 0,
  },
  contentContainer: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 30,
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: 'transparent',
    minHeight: 44,
  },
  selectedCategory: {
    backgroundColor: '#F7F7F7',
    borderColor: '#222222',
    borderWidth: 1.5,
  },
  iconContainer: {
    marginRight: 6,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIconContainer: {
    // Icon color is handled by Ionicons color prop
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#717171',
    letterSpacing: 0.2,
  },
  selectedText: {
    color: '#222222',
    fontWeight: '700',
  },
});

export default CategoryFilter;

