import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { format } from 'date-fns';

const MessageBubble = ({ message, isOwn }) => {
  return (
    <View
      style={[
        styles.container,
        isOwn ? styles.ownMessage : styles.otherMessage,
      ]}
    >
      <Text style={[styles.text, isOwn && styles.ownText]}>
        {message.text}
      </Text>
      <Text style={[styles.time, isOwn && styles.ownTime]}>
        {format(new Date(message.createdAt), 'HH:mm')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  ownMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#FF5A5F',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  ownText: {
    color: '#fff',
  },
  time: {
    fontSize: 10,
    color: '#666',
    alignSelf: 'flex-end',
  },
  ownTime: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
});

export default MessageBubble;

