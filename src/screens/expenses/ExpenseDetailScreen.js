import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import useExpenseStore                from '../../store/useExpenseStore';
import { expensesApi }                from '../../api/expensesApi';
import ConfirmModal                   from '../../components/ConfirmModal';
import CategoryBadge                  from '../../components/CategoryBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { COLORS }                     from '../../utils/constants';

const ExpenseDetailScreen = ({ route, navigation }) => {
  const { expense: initial } = route.params;
  const storeExpense  = useExpenseStore((s) => s.expenses.find((e) => e.id === initial.id));
  const expense       = storeExpense || initial;
  const removeExpense = useExpenseStore((s) => s.removeExpense);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting,    setDeleting]    = useState(false);

  const handleDelete = async () => {
    setShowConfirm(false);
    setDeleting(true);
    try {
      await expensesApi.remove(expense.id);
      removeExpense(expense.id);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Delete Failed', err.message || 'Could not delete. Please try again.');
    } finally { setDeleting(false); }
  };

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Gradient amount hero */}
        <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.hero}>
          <Text style={styles.heroLabel}>Amount Spent</Text>
          <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
          <Text style={styles.title}>{expense.title}</Text>
          {expense.categoryName
            ? <CategoryBadge name={expense.categoryName}
                color="rgba(255,255,255,0.4)" size="lg" />
            : null}
        </LinearGradient>

        {/* Detail rows */}
        <View style={styles.card}>
          <Row iconName="calendar-outline" label="Date"        value={formatDate(expense.date)} />
          <Row iconName="pricetag-outline"  label="Category"    value={expense.categoryName || '—'} />
          {expense.description
            ? <Row iconName="document-text-outline" label="Description"
                value={expense.description} multiline />
            : null}
          <Row iconName="time-outline" label="Recorded"
            value={expense.createdAt ? formatDate(expense.createdAt) : '—'} last />
        </View>

        {/* Action buttons */}
        <TouchableOpacity style={styles.editBtn}
          onPress={() => navigation.navigate('EditExpense', { expense })}>
          <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.editBtnGradient}>
            <Ionicons name="create-outline" size={18} color="#fff" />
            <Text style={styles.editText}>Edit Expense</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.deleteBtn, deleting && styles.btnDim]}
          onPress={() => setShowConfirm(true)} disabled={deleting}>
          {deleting
            ? <ActivityIndicator color={COLORS.error} />
            : <>
                <Ionicons name="trash-outline" size={18} color={COLORS.error} />
                <Text style={styles.deleteText}>Delete Expense</Text>
              </>}
        </TouchableOpacity>
      </ScrollView>

      <ConfirmModal visible={showConfirm} title="Delete Expense?"
        message={`"${expense.title}" will be permanently removed.`}
        onConfirm={handleDelete} onCancel={() => setShowConfirm(false)} />
    </SafeAreaView>
  );
};

const Row = ({ iconName, label, value, multiline = false, last = false }) => (
  <View style={[styles.row, last && styles.rowLast]}>
    <View style={styles.rowIconWrap}>
      <Ionicons name={iconName} size={16} color={COLORS.primary} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, multiline && { lineHeight: 22 }]}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: COLORS.background },
  content:       { paddingBottom: 40 },
  hero:          { margin: 20, borderRadius: 24, padding: 26, alignItems: 'center', gap: 10 },
  heroLabel:     { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600',
    textTransform: 'uppercase', letterSpacing: 0.5 },
  amount:        { fontSize: 42, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
  title:         { fontSize: 18, fontWeight: '600', color: 'rgba(255,255,255,0.9)' },
  card:          { backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 20,
    overflow: 'hidden', shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08,
    shadowRadius: 12, elevation: 4 },
  row:           { flexDirection: 'row', alignItems: 'flex-start',
    padding: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  rowLast:       { borderBottomWidth: 0 },
  rowIconWrap:   { width: 34, height: 34, borderRadius: 10,
    backgroundColor: '#EDE9FE', justifyContent: 'center',
    alignItems: 'center', marginRight: 12 },
  rowLabel:      { fontSize: 11, fontWeight: '700', color: COLORS.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  rowValue:      { fontSize: 15, color: COLORS.text, fontWeight: '600' },
  editBtn:       { marginHorizontal: 20, marginTop: 16, borderRadius: 16, overflow: 'hidden' },
  editBtnGradient:{ paddingVertical: 16, flexDirection: 'row',
    justifyContent: 'center', alignItems: 'center', gap: 8 },
  editText:      { color: '#fff', fontWeight: '800', fontSize: 15 },
  deleteBtn:     { marginHorizontal: 20, marginTop: 10, paddingVertical: 15,
    borderRadius: 16, flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', gap: 8, backgroundColor: COLORS.errorLight,
    borderWidth: 1.5, borderColor: '#FECACA' },
  deleteText:    { color: COLORS.error, fontWeight: '700', fontSize: 15 },
  btnDim:        { opacity: 0.6 },
});

export default ExpenseDetailScreen;
