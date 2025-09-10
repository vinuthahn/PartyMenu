//src/components/FilterToggle.js
import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';

const VegIcon = ({ isActive }) => (
  <View style={[styles.vegIcon, isActive && styles.activeVegIcon]}>
    <View style={styles.vegDot} />
  </View>
);

const NonVegIcon = ({ isActive }) => (
  <View style={[styles.nonVegIcon, isActive && styles.activeNonVegIcon]}>
    <View style={styles.nonVegDot} />
  </View>
);

const Toggle = ({ active, color, onPress }) => {
  const progress = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: active ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [active, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 28], // knob slides to align with right track
  });

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <View style={styles.shell}>
        <View style={styles.track} />
        <Animated.View
          style={[
            styles.squareKnob,
            { borderColor: color, transform: [{ translateX }] },
          ]}
        >
          <View style={[styles.dot, { backgroundColor: color }]} />
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

export default function FilterToggle({ vegFilter, nonVegFilter, onVegToggle, onNonVegToggle }) {
  return (
    <View style={styles.container}>
      <Toggle active={vegFilter} color="#4CAF50" onPress={onVegToggle} />
      <Toggle active={nonVegFilter} color="#F44336" onPress={onNonVegToggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  shell: {
    width: 66,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#efefef',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  squareKnob: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#fff',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    left: 6,
    top: 6,
  },
  track: {
    position: 'absolute',
    right: 8,
    top: 11,
    width: 36,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#efefef',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});