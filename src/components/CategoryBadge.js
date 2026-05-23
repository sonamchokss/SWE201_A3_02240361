import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CategoryBadge = ({ name, color = '#7C3AED', size = 'sm' }) => {
  const lg = size === 'lg';
  return (
    <View style={[styles.badge, { backgroundColor: color + '18', borderColor: color + '44' },
      lg && styles.lgBadge]}>
      <View style={[styles.dot, { backgroundColor: color }, lg && styles.lgDot]} />
      <Text style={[styles.text, { color }, lg && styles.lgText]}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge:   { flexDirection: 'row', alignItems: 'center', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1,
    gap: 6, alignSelf: 'flex-start' },
  lgBadge: { paddingHorizontal: 14, paddingVertical: 7 },
  dot:     { width: 7, height: 7, borderRadius: 4 },
  lgDot:   { width: 10, height: 10 },
  text:    { fontSize: 11, fontWeight: '700' },
  lgText:  { fontSize: 13 },
});

export default CategoryBadge;
