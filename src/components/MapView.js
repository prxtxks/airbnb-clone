import React from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';

// Only import MapView on native platforms (not web)
let MapView, Marker;
if (Platform.OS !== 'web') {
  try {
    const maps = require('react-native-maps');
    MapView = maps.default;
    Marker = maps.Marker;
  } catch (e) {
    console.warn('react-native-maps not available');
  }
}

const CustomMapView = ({ properties, initialRegion, onMarkerPress }) => {
  // Web fallback - show location text instead of map
  if (Platform.OS === 'web' || !MapView) {
    return (
      <View style={styles.container}>
        <View style={styles.webFallback}>
          <Text style={styles.webFallbackText}>📍 Map View</Text>
          {properties && properties.length > 0 && (
            <View style={styles.locationsList}>
              {properties.map((property) => (
                <Text
                  key={property._id}
                  style={styles.locationItem}
                  onPress={() => onMarkerPress && onMarkerPress(property)}
                >
                  {property.title} - {property.location?.address 
                ? `${property.location.address}, ${property.location.city || ''}`.trim()
                : typeof property.location === 'string' 
                  ? property.location 
                  : 'Location not available'}
                </Text>
              ))}
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton
      >
        {properties && properties.map((property) => (
          <Marker
            key={property._id}
            coordinate={{
              latitude: property.location?.latitude || property.location.latitude,
              longitude: property.location?.longitude || property.location.longitude,
            }}
            title={property.title}
            description={property.location?.address 
              ? `${property.location.address}, ${property.location.city || ''}`.trim()
              : typeof property.location === 'string' 
                ? property.location 
                : 'Location not available'}
            onPress={() => onMarkerPress && onMarkerPress(property)}
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  webFallbackText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  locationsList: {
    width: '100%',
  },
  locationItem: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    fontSize: 14,
  },
});

export default CustomMapView;

