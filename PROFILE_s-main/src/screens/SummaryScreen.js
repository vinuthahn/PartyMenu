//src/screens/SummaryScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  SafeAreaView,
  StatusBar 
} from 'react-native';
import { dishesData } from '../data/dishes';

export default function SummaryScreen({ route, navigation }) {
  const { selectedDishIds } = route.params || { selectedDishIds: [] };
  const selectedDishes = dishesData.filter(d => selectedDishIds.includes(d.id));

  const groupedDishes = selectedDishes.reduce((acc, dish) => {
    if (!acc[dish.mealType]) {
      acc[dish.mealType] = [];
    }
    acc[dish.mealType].push(dish);
    return acc;
  }, {});

  const getCategoryDisplayName = (category) => {
    switch (category) {
      case 'MAIN COURSE': return 'Main Courses';
      case 'STARTER': return 'Starters';
      case 'DESSERT': return 'Desserts';
      case 'SIDES': return 'Sides';
      default: return category;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {Object.entries(groupedDishes).map(([category, dishes]) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>
              {getCategoryDisplayName(category)} ({dishes.length})
            </Text>
            
            {dishes.map(dish => (
              <View key={dish.id} style={styles.dishCard}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.dishDescription} numberOfLines={2}>
                  {dish.description}
                </Text>
              </View>
            ))}
          </View>
        ))}

        <View style={styles.totalSection}>
          <Text style={styles.totalText}>
            Total Dishes Selected: {selectedDishIds.length}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  dishCard: {
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  dishName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  dishDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    fontWeight: '400',
  },
  totalSection: {
    marginTop: 16,
    marginBottom: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  totalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  bottomSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  continueButton: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});