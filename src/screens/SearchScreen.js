import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { searchProperties, clearSearchResults, fetchProperties } from '../store/slices/propertySlice';
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';
import FiltersModal from '../components/FiltersModal';
import { Ionicons } from '@expo/vector-icons';

const SearchScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { searchResults, properties, loading } = useSelector((state) => state.properties);
  const [query, setQuery] = useState(route?.params?.query || '');
  const [searchTimeout, setSearchTimeout] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({});

  // Fetch all properties on mount
  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  useEffect(() => {
    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    // If query exists, search after a short delay (debounce)
    if (query && query.trim() !== '') {
      const timeout = setTimeout(() => {
        dispatch(searchProperties({ query: query.trim(), filters: appliedFilters }));
      }, 300); // 300ms debounce
      setSearchTimeout(timeout);
    } else {
      // Clear results if query is empty - show all properties
      dispatch(clearSearchResults());
    }

    // Cleanup
    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [query, dispatch]);

  // Initial search if route params provided
  useEffect(() => {
    if (route?.params?.query && route.params.query !== query) {
      setQuery(route.params.query);
      dispatch(searchProperties({ query: route.params.query, filters: appliedFilters }));
    }
  }, [route?.params?.query]);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    // Search will be triggered by useEffect with debounce
  };

  const handleApplyFilters = (filters) => {
    setAppliedFilters(filters);
    // Re-search with filters
    if (query && query.trim() !== '') {
      dispatch(searchProperties({ query: query.trim(), filters }));
    } else {
      // Convert filters to query params
      const queryParams = {};
      if (filters.minPrice) queryParams.minPrice = filters.minPrice;
      if (filters.maxPrice) queryParams.maxPrice = filters.maxPrice;
      if (filters.smokingAllowed !== undefined) queryParams.smoking = filters.smokingAllowed;
      if (filters.petsAllowed !== undefined) queryParams.pets = filters.petsAllowed;
      if (filters.amenities && filters.amenities.length > 0) {
        queryParams.amenities = filters.amenities;
      }
      dispatch(fetchProperties(queryParams));
    }
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (appliedFilters.minPrice || appliedFilters.maxPrice) count++;
    if (appliedFilters.smokingAllowed) count++;
    if (appliedFilters.petsAllowed) count++;
    if (appliedFilters.amenities && appliedFilters.amenities.length > 0) count++;
    return count;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
      </View>
      <View style={styles.searchRow}>
        <View style={styles.searchBarContainer}>
          <SearchBar 
            onSearch={handleSearch} 
            onSearchChange={handleSearch}
            value={query}
            placeholder="Where to?" 
          />
        </View>
        <TouchableOpacity
          style={[styles.filterButton, getActiveFiltersCount() > 0 && styles.filterButtonActive]}
          onPress={() => setShowFilters(true)}
        >
          <Ionicons 
            name="options-outline" 
            size={20} 
            color={getActiveFiltersCount() > 0 ? '#fff' : '#222222'} 
          />
          {getActiveFiltersCount() > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{getActiveFiltersCount()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      {loading ? (
        <View style={styles.center}>
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      ) : (
        <FlatList
          data={query && query.trim() !== '' ? searchResults : properties}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <PropertyCard
              property={item}
              onPress={() => navigation.navigate('Property', { id: item._id })}
            />
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                {query && query.trim() !== '' 
                  ? `No properties found for "${query}"` 
                  : 'Start typing to search properties'}
              </Text>
              {query && query.trim() !== '' && (
                <Text style={styles.emptySubtext}>
                  Try searching by city, state, or property name
                </Text>
              )}
            </View>
          }
        />
      )}
      <FiltersModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleApplyFilters}
        initialFilters={appliedFilters}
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  searchBarContainer: {
    flex: 1,
    marginRight: 8,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  filterButtonActive: {
    backgroundColor: '#222222',
    borderColor: '#222222',
  },
  filterBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FF5A5F',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  list: {
    padding: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#222222',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#717171',
  },
  loadingText: {
    fontSize: 16,
    color: '#717171',
  },
});

export default SearchScreen;

