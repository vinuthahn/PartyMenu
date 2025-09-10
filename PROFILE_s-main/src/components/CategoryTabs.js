//src/components/CategoryTabs.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const MEAL_TYPES = [
  { key: 'STARTER', label: 'Starter' },
  { key: 'MAIN COURSE', label: 'Main Course' },
  { key: 'DESSERT', label: 'Dessert' },
  { key: 'SIDES', label: 'Sides' }
];

export default function CategoryTabs({ selectedCategory, onCategorySelect, getCategoryCount }) {
  return (
    <View style={styles.container}>
      {MEAL_TYPES.map((category) => {
        const count = getCategoryCount(category.key);
        const isActive = selectedCategory === category.key;
        
        return (
          <TouchableOpacity
            key={category.key}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onCategorySelect(category.key)}
          >
            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
              {category.label} {typeof count === 'number' ? count : 8}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    gap: 6,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  activeTab: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  tabText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    numberOfLines: 1,
    flexShrink: 1,
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },
});