//src/components/SearchBar.js
import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';

export default function SearchBar({ searchQuery, onSearchChange, onBackPress }) {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.leftIcon} onPress={onBackPress}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dish for your party......"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={onSearchChange}
          />
          <TouchableOpacity style={styles.searchIcon} activeOpacity={0.7}>
            <Text style={styles.searchSymbol}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: 48,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    width: '100%',
  },
  backButton: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 40,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  leftIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '400',
    paddingVertical: 0,
  },
  searchIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 20,
    color: '#1a1a1a',
    fontWeight: 'bold',
    lineHeight: 20,
  },
  searchSymbol: {
    fontSize: 16,
    color: '#999',
  },
});