//src/screens/IngredientScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  SafeAreaView, 
  StyleSheet,
  StatusBar,
  TouchableOpacity 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ingredientsData } from '../data/ingredients';

export default function IngredientScreen({ route, navigation }) {
  const { dish } = route.params || {};

  if (!dish) return <Text>No dish selected</Text>;

  const ingredients = ingredientsData[dish.id] || [];

  const renderIngredient = ({ item }) => (
    <View style={styles.ingredientRow}>
      <Text style={styles.ingredientName}>{item.name}</Text>
      <Text style={styles.ingredientQuantity}>{item.quantity}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack?.()}>
          <Ionicons name="chevron-back" size={22} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Ingredient list</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.dishHeader}>
        <View style={styles.dishInfo}>
          <Text style={styles.dishTitle}>{dish.name}</Text>
          <Text style={styles.dishDescription}>{dish.description}</Text>
        </View>
        <View style={styles.imageContainer}>
          <Image 
            source={{ 
              uri: dish.image || (dish.category && dish.category.image) || 
                   'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop'
            }} 
            style={styles.dishImage}
            resizeMode="cover"
          />
        </View>
      </View>

      <View style={styles.ingredientsSection}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        <Text style={styles.servingText}>For 2 people</Text>
        
        <FlatList
          data={ingredients}
          keyExtractor={(item, index) => `${dish.id}-${index}`}
          renderItem={renderIngredient}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ingredientsList}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topTitle: {
    flex: 1,
    textAlign: 'left',
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginLeft: 4,
  },
  dishHeader: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dishInfo: {
    flex: 1,
    paddingRight: 16,
  },
  dishTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dishDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    fontWeight: '400',
  },
  imageContainer: {
    width: 118,
    height: 88,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  dishImage: {
    width: '100%',
    height: '100%',
  },
  ingredientsSection: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  servingText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    fontWeight: '400',
  },
  ingredientsList: {
    paddingBottom: 20,
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  ingredientName: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '400',
  },
  ingredientQuantity: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});