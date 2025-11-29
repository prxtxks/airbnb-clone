import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SearchBar = ({ onSearch, onSearchChange, placeholder = 'Search destinations...', value: controlledValue }) => {
  const [internalQuery, setInternalQuery] = useState('');
  const query = controlledValue !== undefined ? controlledValue : internalQuery;

  const handleChange = (text) => {
    if (controlledValue === undefined) {
      setInternalQuery(text);
    }
    if (onSearchChange) {
      onSearchChange(text);
    }
  };

  const handleSearch = () => {
    if (onSearch && query.trim()) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    const emptyValue = '';
    if (controlledValue === undefined) {
      setInternalQuery(emptyValue);
    }
    if (onSearchChange) {
      onSearchChange(emptyValue);
    }
    if (onSearch) {
      onSearch(emptyValue);
    }
  };

  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="#717171" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#717171"
        value={query}
        onChangeText={handleChange}
        onSubmitEditing={handleSearch}
        returnKeyType="search"
      />
      {query.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Ionicons name="close-circle" size={20} color="#717171" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderRadius: 40,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginHorizontal: 20,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
    fontWeight: '400',
  },
  clearButton: {
    padding: 4,
  },
});

export default SearchBar;

