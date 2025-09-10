//src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from '../screens/MenuScreen';
import IngredientScreen from '../screens/IngredientScreen';
import SummaryScreen from '../screens/SummaryScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Menu" 
          component={MenuScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Ingredients" 
          component={IngredientScreen}
          options={{
            title: 'Ingredient list',
            headerStyle: { 
              backgroundColor: '#fff',
              elevation: 0,
              shadowOpacity: 0,
            },
            headerTitleStyle: { 
              color: '#1a1a1a', 
              fontSize: 18, 
              fontWeight: '600' 
            },
            headerTintColor: '#1a1a1a',
          }}
        />
        <Stack.Screen 
          name="Summary" 
          component={SummaryScreen}
          options={{
            title: 'Summary - Trial Journey',
            headerStyle: { 
              backgroundColor: '#fff',
              elevation: 0,
              shadowOpacity: 0,
            },
            headerTitleStyle: { 
              color: '#1a1a1a', 
              fontSize: 18, 
              fontWeight: '600' 
            },
            headerTintColor: '#1a1a1a',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}