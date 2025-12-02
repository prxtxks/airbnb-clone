import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProperties } from '../store/slices/propertySlice';
import PropertyCard from '../components/PropertyCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import DateGuestPicker from '../components/DateGuestPicker';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { properties, loading } = useSelector((state) => state.properties);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    checkIn: null,
    checkOut: null,
    guests: null,
  });

  useEffect(() => {
    const queryParams = {};
    if (filters.guests) queryParams.guests = filters.guests;
    if (filters.checkIn) queryParams.checkIn = filters.checkIn.toISOString();
    if (filters.checkOut) queryParams.checkOut = filters.checkOut.toISOString();
    if (Object.keys(queryParams).length > 0) {
      dispatch(fetchProperties(queryParams));
    }
  }, [dispatch, filters]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchProperties());
    setRefreshing(false);
  };

  // Filter by category
  let filteredProperties =
    selectedCategory === 'all'
      ? properties
      : properties.filter((p) => p.category === selectedCategory);

  // Filter by search query if provided
  if (searchQuery && searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().trim();
    filteredProperties = filteredProperties.filter((p) => {
      const title = (p.title || '').toLowerCase();
      const description = (p.description || '').toLowerCase();
      const address = (p.location?.address || '').toLowerCase();
      const city = (p.location?.city || '').toLowerCase();
      const state = (p.location?.state || '').toLowerCase();
      const country = (p.location?.country || '').toLowerCase();
      const category = (p.category || '').toLowerCase();
      
      return (
        title.includes(query) ||
        description.includes(query) ||
        address.includes(query) ||
        city.includes(query) ||
        state.includes(query) ||
        country.includes(query) ||
        category.includes(query)
      );
    });
  }

  const handleSearch = (query) => {
    if (query && query.trim() !== '') {
      // If query is provided, navigate to search screen for full search
      navigation.navigate('Search', { query: query.trim() });
    } else {
      // Clear local search
      setSearchQuery('');
    }
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
      </View>
      <SearchBar 
        onSearch={handleSearch} 
        onSearchChange={handleSearchChange}
        value={searchQuery}
      />
      <DateGuestPicker onFiltersChange={setFilters} />
      <View style={styles.filterSection}>
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </View>
      <FlatList
        data={filteredProperties}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            onPress={() => navigation.navigate('Property', { id: item._id })}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#222222',
    letterSpacing: -0.5,
  },
  filterSection: {
    backgroundColor: '#fff',
  },
  list: {
    padding: 15,
  },
});

export default HomeScreen;

