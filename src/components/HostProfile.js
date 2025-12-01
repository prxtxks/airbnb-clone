import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HostProfile = ({ host, onContact }) => {
  if (!host) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {host.avatar ? (
            <Image source={{ uri: host.avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {host.name?.charAt(0).toUpperCase() || 'H'}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.hostInfo}>
          <Text style={styles.hostName}>{host.name}</Text>
          <Text style={styles.hostRole}>
            {host.role === 'host' ? 'Superhost' : 'Host'}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.contactButton} onPress={onContact}>
        <Ionicons name="chatbubble-outline" size={18} color="#222222" />
        <Text style={styles.contactButtonText}>Contact Host</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF5A5F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  hostInfo: {
    flex: 1,
  },
  hostName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 4,
  },
  hostRole: {
    fontSize: 14,
    color: '#717171',
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#222222',
    borderRadius: 8,
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    marginLeft: 8,
  },
});

export default HostProfile;

