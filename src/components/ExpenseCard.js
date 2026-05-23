import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency, formatDate } from '../utils/formatters';
import { COLORS } from '../utils/constants';

const CATEGORY_ICONS = {
  food: 'restaurant-outline', transport: 'car-outline',
  shopping: 'bag-outline', bills: 'receipt-outline',
  entertainment: 'musical-notes-outline', health: 'heart-outline',
  default: 'wallet-outline',
};

const getCategoryIcon = (name = '') => {
  const n = name.toLowerCase();
  if (n.includes('food') || n.includes('dining') || n.includes('lunch') || n.includes('cafe'))
    return 'restaurant-outline';
  if (n.includes('transport') || n.includes('uber') || n.includes('taxi') || n.includes('car'))
    return 'car-outline';
  if (n.includes('shop') || n.includes('store') || n.includes('bata'))
    return 'bag-outline';
  if (n.includes('bill') || n.includes('util') || n.includes('electric'))
    return 'receipt-outline';
  if (n.includes('entertain') || n.includes('movie') || n.includes('music'))
    return 'musical-notes-outline';
  if (n.includes('health') || n.includes('medical') || n.includes('gym'))
    return 'heart-outline';
  return 'wallet-outline';
};

const ExpenseCard = ({ expense, onPress }) => {
  const { title, amount, date, categoryName, categoryColor } = expense;
  const iconName  = getCategoryIcon(categoryName);
  const bgColor   = categoryColor || COLORS.primary;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      {/* Circle icon */}
      <View style={[styles.iconCircle, { backgroundColor: bgColor + '20' }]}>
        <Ionicons name={iconName} size={20} color={bgColor || COLORS.primary} />
      </View>

      {/* Title + date */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.date}>{formatDate(date)}</Text>
      </View>

      {/* Amount */}
      <Text style={[styles.amount, { color: COLORS.expense }]}>
        -{formatCurrency(amount)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card:       { backgroundColor: COLORS.card, borderRadius: 16, padding: 14,
    marginHorizontal: 20, marginVertical: 5,
    flexDirection: 'row', alignItems: 'center',
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  iconCircle: { width: 46, height: 46, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  info:       { flex: 1 },
  title:      { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 3 },
  date:       { fontSize: 12, color: COLORS.textMuted, fontWeight: '500' },
  amount:     { fontSize: 15, fontWeight: '800' },
});

export default ExpenseCard;
