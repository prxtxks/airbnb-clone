import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPropertyById } from '../store/slices/propertySlice';
import { Ionicons } from '@expo/vector-icons';
import ReviewCard from '../components/ReviewCard';
import HostProfile from '../components/HostProfile';
import CustomMapView from '../components/MapView';
import { formatLocation } from '../utils/helpers';

const { width } = Dimensions.get('window');

const PropertyScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { selectedProperty, loading } = useSelector((state) => state.properties);
  const { user } = useSelector((state) => state.auth);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);

  useEffect(() => {
    if (route.params?.id) {
      dispatch(fetchPropertyById(route.params.id));
    }
  }, [route.params?.id, dispatch]);

  if (loading || !selectedProperty) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const handleBook = () => {
    navigation.navigate('Booking', { propertyId: selectedProperty._id });
  };

  const handleContactHost = () => {
    navigation.navigate('Chat', {
      conversationId: `host-${selectedProperty.host?._id}`,
      receiverId: selectedProperty.host?._id,
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Ionicons
        key={i}
        name={i < Math.round(rating) ? 'star' : 'star-outline'}
        size={16}
        color="#FF5A5F"
      />
    ));
  };

  const amenities = selectedProperty.amenities || [];
  const reviews = selectedProperty.reviews || [];
  const images = selectedProperty.images || [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setCurrentImageIndex(index);
            }}
          >
            {images.map((image, index) => (
              <Image key={index} source={{ uri: image }} style={styles.image} />
            ))}
          </ScrollView>
          {images.length > 1 && (
            <View style={styles.imageIndicator}>
              <Text style={styles.imageIndicatorText}>
                {currentImageIndex + 1} / {images.length}
              </Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.showAllButton}
            onPress={() => setShowAllImages(!showAllImages)}
          >
            <Ionicons name="grid-outline" size={20} color="#fff" />
            <Text style={styles.showAllText}>Show all photos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <Text style={styles.title}>{selectedProperty.title}</Text>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={14} color="#FF5A5F" />
                <Text style={styles.ratingBadgeText}>
                  {selectedProperty.rating?.toFixed(1) || 'New'}
                </Text>
              </View>
            </View>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color="#717171" />
              <Text style={styles.location}>
                {formatLocation(selectedProperty.location)}
              </Text>
            </View>
          </View>

          {/* Property Details */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Ionicons name="people-outline" size={20} color="#222222" />
              <Text style={styles.detailText}>
                {selectedProperty.guests || 1} {selectedProperty.guests === 1 ? 'guest' : 'guests'}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="bed-outline" size={20} color="#222222" />
              <Text style={styles.detailText}>
                {selectedProperty.bedrooms || 1} {selectedProperty.bedrooms === 1 ? 'bedroom' : 'bedrooms'}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="water-outline" size={20} color="#222222" />
              <Text style={styles.detailText}>
                {selectedProperty.bathrooms || 1} {selectedProperty.bathrooms === 1 ? 'bathroom' : 'bathrooms'}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* About Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About this place</Text>
            <Text style={styles.description}>{selectedProperty.description}</Text>
          </View>

          <View style={styles.divider} />

          {/* Amenities */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What this place offers</Text>
            <View style={styles.amenitiesGrid}>
              {amenities.map((amenity, index) => (
                <View key={index} style={styles.amenityItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#222222" />
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
            {selectedProperty.smokingAllowed !== undefined && (
              <View style={styles.policyRow}>
                <Ionicons
                  name={selectedProperty.smokingAllowed ? 'checkmark-circle' : 'close-circle'}
                  size={20}
                  color={selectedProperty.smokingAllowed ? '#222222' : '#CCCCCC'}
                />
                <Text style={styles.policyText}>
                  {selectedProperty.smokingAllowed ? 'Smoking allowed' : 'No smoking'}
                </Text>
              </View>
            )}
            {selectedProperty.petsAllowed !== undefined && (
              <View style={styles.policyRow}>
                <Ionicons
                  name={selectedProperty.petsAllowed ? 'checkmark-circle' : 'close-circle'}
                  size={20}
                  color={selectedProperty.petsAllowed ? '#222222' : '#CCCCCC'}
                />
                <Text style={styles.policyText}>
                  {selectedProperty.petsAllowed ? 'Pets allowed' : 'No pets'}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          {/* Map */}
          {selectedProperty.location?.latitude && selectedProperty.location?.longitude && (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Where you'll be</Text>
                <View style={styles.mapContainer}>
                  <CustomMapView
                    properties={[selectedProperty]}
                    initialRegion={{
                      latitude: selectedProperty.location.latitude,
                      longitude: selectedProperty.location.longitude,
                      latitudeDelta: 0.01,
                      longitudeDelta: 0.01,
                    }}
                  />
                </View>
                <Text style={styles.mapAddress}>
                  {formatLocation(selectedProperty.location)}
                </Text>
              </View>
              <View style={styles.divider} />
            </>
          )}

          {/* Host Profile */}
          {selectedProperty.host && (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Meet your host</Text>
                <HostProfile host={selectedProperty.host} onContact={handleContactHost} />
              </View>
              <View style={styles.divider} />
            </>
          )}

          {/* Reviews */}
          <View style={styles.section}>
            <View style={styles.reviewsHeader}>
              <View style={styles.reviewsHeaderLeft}>
                <Ionicons name="star" size={20} color="#FF5A5F" />
                <Text style={styles.reviewsTitle}>
                  {selectedProperty.rating?.toFixed(1) || 'New'} · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </Text>
              </View>
            </View>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))
            ) : (
              <View style={styles.noReviews}>
                <Text style={styles.noReviewsText}>No reviews yet</Text>
                <Text style={styles.noReviewsSubtext}>
                  Be the first to review this property!
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Fixed Footer */}
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${selectedProperty.price}</Text>
          <Text style={styles.priceLabel}>night</Text>
        </View>
        <TouchableOpacity style={styles.bookButton} onPress={handleBook}>
          <Text style={styles.bookButtonText}>Reserve</Text>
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
  imageContainer: {
    position: 'relative',
  },
  image: {
    width,
    height: 400,
    resizeMode: 'cover',
  },
  imageIndicator: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  imageIndicatorText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  showAllButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  showAllText: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222222',
    flex: 1,
    marginRight: 12,
    lineHeight: 32,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ratingBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
    marginLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  location: {
    fontSize: 15,
    color: '#717171',
    marginLeft: 6,
    textDecorationLine: 'underline',
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#EBEBEB',
    marginBottom: 24,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailText: {
    fontSize: 13,
    color: '#717171',
    marginTop: 6,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#EBEBEB',
    marginVertical: 24,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#222222',
    lineHeight: 24,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 16,
  },
  amenityText: {
    fontSize: 16,
    color: '#222222',
    marginLeft: 12,
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  policyText: {
    fontSize: 16,
    color: '#222222',
    marginLeft: 12,
  },
  mapContainer: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  mapAddress: {
    fontSize: 14,
    color: '#717171',
    marginTop: 8,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  reviewsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewsTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222222',
    marginLeft: 8,
  },
  noReviews: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  noReviewsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 8,
  },
  noReviewsSubtext: {
    fontSize: 14,
    color: '#717171',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222222',
  },
  priceLabel: {
    fontSize: 14,
    color: '#717171',
    marginTop: 2,
  },
  bookButton: {
    backgroundColor: '#222222',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
    minWidth: 120,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PropertyScreen;

