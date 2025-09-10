//src/components/DishCard.js
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ingredientsData } from '../data/ingredients';

const VegIcon = () => (
  <View style={styles.vegIcon}>
    <View style={styles.vegDot} />
  </View>
);

const NonVegIcon = () => (
  <View style={styles.nonVegIcon}>
    <View style={styles.nonVegDot} />
  </View>
);

export default function DishCard({ dish, isSelected, onToggle }) {
  const navigation = useNavigation();
  const [isPressed, setIsPressed] = useState(false);

  const [showIngredients, setShowIngredients] = useState(false);
  const openIngredients = () => {
    setShowIngredients(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.dishName} numberOfLines={1}>{dish.name}</Text>
          {dish.type === 'VEG' ? <VegIcon /> : <NonVegIcon />}
        </View>
        
        <Text style={styles.categoryText}>{dish.category?.name || 'Category'}</Text>
        
        <Text style={styles.description} numberOfLines={2}>
          {dish.description}
        </Text>
        
        <View style={styles.actions}>
          <View style={styles.ingredientButton}>
            <Text style={styles.ingredientButtonText}>👜 Ingredient</Text>
          </View>
          <View style={styles.overlapRow}>
            {Array.from((ingredientsData[dish.id] || []).slice(0, 3)).map((ing, idx) => (
              <View key={idx} style={[styles.overlapItem, { left: idx * 12 }]} />
            ))}
          </View>
        </View>
      </View>

      <View style={styles.imageContainer}>
        <Pressable onPress={openIngredients} style={{ flex: 1 }}>
          <Image 
            source={{ 
              uri: dish.image || (dish.category && dish.category.image) || 
                   'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop'
            }} 
            style={styles.dishImage} 
            resizeMode="cover"
          />
        </Pressable>
        <Pressable
          onPress={() => onToggle(dish.id)}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          style={[
            styles.overlayButton,
            isSelected ? styles.overlayRemove : styles.overlayAdd,
            isPressed && styles.overlayPressed
          ]}
        >
          <Text style={[
            styles.overlayText,
            isSelected ? styles.overlayRemoveText : styles.overlayAddText
          ]}>{isSelected ? 'Remove' : 'Add +'}</Text>
        </Pressable>
      </View>

      {/* Modal for blurred background and ingredient details */}
      <Modal visible={showIngredients} transparent animationType="fade" onRequestClose={() => setShowIngredients(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setShowIngredients(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Image
              source={{ uri: dish.image }}
              style={styles.modalImage}
              resizeMode="cover"
            />
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitle}>{dish.name}</Text>
              <Pressable style={styles.modalRemove} onPress={() => { onToggle(dish.id); }}>
                <Text style={styles.modalRemoveText}>{isSelected ? 'Remove' : 'Add +'}</Text>
              </Pressable>
            </View>
            <Text style={styles.modalDesc}>
              <Text style={{ fontWeight: '700' }}>{dish.category?.name} </Text>
              {dish.description}
            </Text>
            <Text style={{ color: '#FF6B35', fontWeight: '700' }}>👜 Ingredient</Text>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  imageContainer: {
    width: 96,
    height: 96,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  dishImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dishName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginRight: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    fontWeight: '400',
  },
  description: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 8,
    fontWeight: '400',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  overlapRow: {
    height: 20,
    width: 48,
    marginLeft: 8,
    position: 'relative',
  },
  overlapItem: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD8C7',
    borderWidth: 1,
    borderColor: '#fff',
  },
  ingredientButton: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
  ingredientButtonText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '700',
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  addButton: {
    backgroundColor: '#4CAF50',
  },
  overlayButton: {
    position: 'absolute',
    bottom: -10,
    right: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    minWidth: 80,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayAdd: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  overlayRemove: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#FF6B35',
  },
  overlayPressed: {
    transform: [{ scale: 0.98 }],
    elevation: 1,
    shadowOpacity: 0.06,
  },
  overlayText: {
    fontSize: 14,
    fontWeight: '700',
  },
  overlayAddText: {
    color: '#4CAF50',
  },
  overlayRemoveText: {
    color: '#FF6B35',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    marginHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  modalImage: {
    width: '100%',
    height: 140,
    borderRadius: 14,
    marginBottom: 10,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  modalRemove: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F44336',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  modalRemoveText: {
    color: '#F44336',
    fontWeight: '700',
  },
  modalDesc: {
    fontSize: 13,
    color: '#4a4a4a',
    lineHeight: 18,
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F44336',
  },
  actionButtonText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  removeButtonText: {
    color: '#F44336',
  },
  vegIcon: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#4CAF50',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  vegDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
  },
  nonVegIcon: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#F44336',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  nonVegDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F44336',
  },
});