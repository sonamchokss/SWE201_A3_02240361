import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { expensesApi } from '../../api/expensesApi';
import useForm from '../../hooks/useForm';
import useExpenseStore from '../../store/useExpenseStore';
import { COLORS } from '../../utils/constants';
import { getTodayString } from '../../utils/formatters';
import { validateExpense } from '../../utils/validators';

const CreateExpenseScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { categories, addExpense } = useExpenseStore();
  const [saving,        setSaving]        = useState(false);
  const [showCatPicker, setShowCatPicker] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateAll } =
    useForm(
      { title: '', amount: '', date: getTodayString(), categoryId: '', description: '' },
      validateExpense
    );

  const selectedCat = categories.find((c) => c.id === values.categoryId);

  const handleSave = async () => {
    if (!validateAll()) return;
    setSaving(true);
    try {
      const payload = {
        title: values.title.trim(), amount: parseFloat(values.amount),
        date: values.date, description: values.description.trim(),
        categoryId: values.categoryId,
        categoryName:  selectedCat?.name  || '',
        categoryColor: selectedCat?.color || '',
      };
      const res = await expensesApi.create(payload);
      addExpense(res.data);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Save Failed', err.message || 'Could not save. Please try again.');
    } finally { setSaving(false); }
  };

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingBottom: 24 + insets.bottom }]}
          keyboardShouldPersistTaps="handled">

          <Field label="Title" icon="text-outline" required error={touched.title && errors.title}>
            <TextInput style={[styles.input, touched.title && errors.title && styles.inputErr]}
              placeholder="e.g. Lunch at café" placeholderTextColor="#C4B5FD"
              value={values.title} onChangeText={(v) => handleChange('title', v)}
              onBlur={() => handleBlur('title')} maxLength={60} />
          </Field>

          <Field label="Amount (USD)" icon="cash-outline" required error={touched.amount && errors.amount}>
            <TextInput style={[styles.input, touched.amount && errors.amount && styles.inputErr]}
              placeholder="0.00" placeholderTextColor="#C4B5FD"
              value={values.amount} onChangeText={(v) => handleChange('amount', v)}
              onBlur={() => handleBlur('amount')} keyboardType="decimal-pad" />
          </Field>

          <Field label="Date (YYYY-MM-DD)" icon="calendar-outline" required error={touched.date && errors.date}>
            <TextInput style={[styles.input, touched.date && errors.date && styles.inputErr]}
              placeholder="2025-06-01" placeholderTextColor="#C4B5FD"
              value={values.date} onChangeText={(v) => handleChange('date', v)}
              onBlur={() => handleBlur('date')} maxLength={10} />
          </Field>

          <Field label="Category" icon="pricetag-outline" required error={touched.categoryId && errors.categoryId}>
            <TouchableOpacity
              style={[styles.picker, touched.categoryId && errors.categoryId && styles.inputErr]}
              onPress={() => setShowCatPicker(true)}>
              {selectedCat ? (
                <View style={styles.pickerVal}>
                  <View style={[styles.dot, { backgroundColor: selectedCat.color }]} />
                  <Text style={styles.pickerText}>{selectedCat.name}</Text>
                </View>
              ) : (
                <Text style={styles.pickerPlaceholder}>Select a category…</Text>
              )}
              <Ionicons name="chevron-down" size={16} color={COLORS.textMuted} />
            </TouchableOpacity>
          </Field>

          <Field label="Description (optional)" icon="document-text-outline" error={null}>
            <TextInput style={[styles.input, styles.textarea]}
              placeholder="Add a note…" placeholderTextColor="#C4B5FD"
              value={values.description} onChangeText={(v) => handleChange('description', v)}
              multiline numberOfLines={3} maxLength={200} />
          </Field>

          <TouchableOpacity style={[styles.btn, saving && styles.btnDim]}
            onPress={handleSave} disabled={saving}>
            <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.btnGradient}>
              {saving ? <ActivityIndicator color="#fff" />
                : <>
                    <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                    <Text style={styles.btnText}>Save Expense</Text>
                  </>}
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal visible={showCatPicker} transparent animationType="slide"
        onRequestClose={() => setShowCatPicker(false)}>
        <View style={styles.overlay}>
          <View style={[styles.modalBox, { paddingBottom: 22 + insets.bottom }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Category</Text>
              <TouchableOpacity onPress={() => setShowCatPicker(false)}>
                <Ionicons name="close" size={22} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>
            {categories.length === 0
              ? <View>
                  <Text style={styles.noCatText}>No categories yet. Add some in the Categories tab.</Text>
                  <TouchableOpacity
                    style={styles.emptyCatBtn}
                    onPress={() => {
                      setShowCatPicker(false);
                      navigation.navigate('Categories');
                    }}>
                    <Text style={styles.emptyCatBtnText}>Go to Categories</Text>
                  </TouchableOpacity>
                </View>
              : <FlatList data={categories} keyExtractor={(c) => c.id}
                  contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 10) }}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.catRow}
                      onPress={() => { handleChange('categoryId', item.id); setShowCatPicker(false); }}>
                      <View style={[styles.dot, { backgroundColor: item.color }]} />
                      <Text style={styles.catName}>{item.name}</Text>
                      {values.categoryId === item.id
                        ? <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                        : null}
                    </TouchableOpacity>
                  )} />}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const Field = ({ label, icon, required, error, children }) => (
  <View style={{ marginBottom: 18 }}>
    <View style={styles.labelRow}>
      <Ionicons name={icon} size={13} color={COLORS.textMuted} />
      <Text style={styles.label}>{label}{required ? ' *' : ''}</Text>
    </View>
    {children}
    {error ? <Text style={styles.errText}>{error}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  root:             { flex: 1, backgroundColor: COLORS.background },
  scroll:           { padding: 20, paddingBottom: 40 },
  labelRow:         { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 7 },
  label:            { fontSize: 13, fontWeight: '600', color: COLORS.text },
  input:            { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 14,
    backgroundColor: '#fff', color: COLORS.text, fontWeight: '500' },
  textarea:         { height: 86, textAlignVertical: 'top' },
  inputErr:         { borderColor: COLORS.error },
  errText:          { fontSize: 12, color: COLORS.error, marginTop: 5, fontWeight: '500' },
  picker:           { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff' },
  pickerVal:        { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pickerText:       { fontSize: 14, color: COLORS.text, fontWeight: '600' },
  pickerPlaceholder:{ fontSize: 14, color: '#C4B5FD' },
  dot:              { width: 12, height: 12, borderRadius: 6 },
  btn:              { borderRadius: 16, overflow: 'hidden', marginTop: 8 },
  btnDim:           { opacity: 0.7 },
  btnGradient:      { paddingVertical: 16, flexDirection: 'row',
    justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnText:          { color: '#fff', fontWeight: '800', fontSize: 15 },
  overlay:          { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalBox:         { backgroundColor: '#fff', borderTopLeftRadius: 24,
    borderTopRightRadius: 24, padding: 22, maxHeight: '65%' },
  modalHeader:      { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 16 },
  modalTitle:       { fontSize: 17, fontWeight: '800', color: COLORS.text },
  noCatText:        { color: COLORS.textMuted, textAlign: 'center', padding: 24 },
  emptyCatBtn:      { borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.border,
    alignItems: 'center', paddingVertical: 12, marginTop: 2 },
  emptyCatBtnText:  { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  catRow:           { flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  catName:          { flex: 1, fontSize: 15, color: COLORS.text, fontWeight: '600' },
});

export default CreateExpenseScreen;
