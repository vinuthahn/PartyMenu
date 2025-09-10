//src/screens/MenuScreen.js
import React, { useMemo, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  FlatList, 
  TouchableOpacity,
  StatusBar 
} from 'react-native';
import { dishesData } from '../data/dishes';
import SearchBar from '../components/SearchBar';
import CategoryTabs from '../components/CategoryTabs';
import FilterToggle from '../components/FilterToggle';
import DishCard from '../components/DishCard';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function MenuScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('MAIN COURSE');
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDishIds, setSelectedDishIds] = useState([]);

  const filteredDishes = useMemo(() => {
    return dishesData.filter((dish) => {
      const matchCategory = dish.mealType === selectedCategory;
      const matchSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchType = true;
      if (vegFilter && nonVegFilter) {
        matchType = true; // Show both when both are selected
      } else if (vegFilter) {
        matchType = dish.type === 'VEG';
      } else if (nonVegFilter) {
        matchType = dish.type === 'NON-VEG';
      }
      
      return matchCategory && matchSearch && matchType;
    });
  }, [selectedCategory, searchQuery, vegFilter, nonVegFilter]);

  const getCategoryCount = (category) => {
    return selectedDishIds
      .map((id) => dishesData.find((d) => d.id === id))
      .filter((d) => d && d.mealType === category).length;
  };

  const onToggleDish = (id) => {
    setSelectedDishIds((prev) => 
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const renderDish = ({ item }) => (
    <DishCard 
      dish={item} 
      isSelected={selectedDishIds.includes(item.id)} 
      onToggle={onToggleDish} 
    />
  );

  const getCategoryDisplayName = () => {
    switch (selectedCategory) {
      case 'MAIN COURSE': return 'Main Courses';
      case 'STARTER': return 'Starters';
      case 'DESSERT': return 'Desserts';
      case 'SIDES': return 'Sides';
      default: return selectedCategory;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <SearchBar 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery}
        onBackPress={() => navigation.goBack?.()}
      />

      <CategoryTabs
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        getCategoryCount={getCategoryCount}
      />

      <View style={styles.filterSection}>
        <View style={styles.filterTitleContainer}>
          <Text style={styles.filterTitle}>
            {getCategoryDisplayName()} Selected ({getCategoryCount(selectedCategory)}) <Text style={styles.downArrow}></Text>
          </Text>
        </View>
        <FilterToggle
          vegFilter={vegFilter}
          nonVegFilter={nonVegFilter}
          onVegToggle={() => setVegFilter((v) => !v)}
          onNonVegToggle={() => setNonVegFilter((v) => !v)}
        />
      </View>

      <View style={styles.categoryHeader}>
        <Text style={styles.categoryTitle}>North Indian <Text style={styles.downArrow}>                                                                                 ^</Text></Text>
      </View>

      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderDish}
        contentContainerStyle={styles.dishList}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.totalButton}>
          <Text style={styles.totalText}>
            Total Dish Selected  {selectedDishIds.length}
          </Text>
          <Ionicons name="chevron-down" size={16} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.continueButton, 
            selectedDishIds.length === 0 && styles.continueButtonDisabled
          ]}
          onPress={() => navigation.navigate('Summary', { selectedDishIds })}
          disabled={selectedDishIds.length === 0}
        >
          <Text style={[
            styles.continueButtonText,
            selectedDishIds.length === 0 && styles.continueButtonTextDisabled
          ]}>
            Continue
          </Text>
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
  filterSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  filterTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  downArrow: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
    marginLeft: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  dishList: {
    paddingBottom: 160,
    backgroundColor: '#f8f8f8',
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  totalButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    marginBottom: 12,
  },
  totalText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  continueButton: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#ccc',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  continueButtonTextDisabled: {
    color: '#999',
  },
});