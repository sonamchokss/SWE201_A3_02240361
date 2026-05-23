import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput,
  Modal, StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import useExpenseStore               from '../../store/useExpenseStore';
import { categoriesApi }             from '../../api/categoriesApi';
import useForm                       from '../../hooks/useForm';
import { validateCategory }          from '../../utils/validators';
import ConfirmModal                  from '../../components/ConfirmModal';
import EmptyState                    from '../../components/EmptyState';
import { COLORS, CATEGORY_COLORS }   from '../../utils/constants';

const CategoriesScreen = () => {
  const { categories, addCategory, updateCategory, removeCategory } = useExpenseStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [editTarget,   setEditTarget]   = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving,       setSaving]       = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateAll, resetForm } =
    useForm({ name: '', color: CATEGORY_COLORS[0] }, validateCategory);

  const openAdd = () => {
    setEditTarget(null);
    resetForm({ name: '', color: CATEGORY_COLORS[0] });
    setModalVisible(true);
  };

  const openEdit = (cat) => {
    setEditTarget(cat);
    resetForm({ name: cat.name, color: cat.color });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!validateAll()) return;
    setSaving(true);
    try {
      const payload = { name: values.name.trim(), color: values.color };
      if (editTarget) {
        const res = await categoriesApi.update(editTarget.id, payload);
        updateCategory(editTarget.id, res.data);
      } else {
        const res = await categoriesApi.create(payload);
        addCategory(res.data);
      }
      setModalVisible(false);
    } catch (err) {
      Alert.alert('Error', err.message || 'Could not save category.');
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await categoriesApi.remove(deleteTarget.id);
      removeCategory(deleteTarget.id);
    } catch (err) {
      Alert.alert('Error', err.message || 'Could not delete.');
    } finally { setDeleteTarget(null); }
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <View style={[styles.iconCircle, { backgroundColor: item.color + '22' }]}>
        <Ionicons name="pricetag-outline" size={18} color={item.color} />
      </View>
      <View style={styles.rowInfo}>
        <Text style={styles.catName}>{item.name}</Text>
        <View style={[styles.colorDot, { backgroundColor: item.color }]} />
      </View>
      <TouchableOpacity style={styles.actionBtn} onPress={() => openEdit(item)}>
        <Ionicons name="create-outline" size={18} color={COLORS.primary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={() => setDeleteTarget(item)}>
        <Ionicons name="trash-outline" size={18} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
        <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={styles.addBtnGradient}>
          <Ionicons name="add-circle-outline" size={18} color="#fff" />
          <Text style={styles.addBtnText}>Add Category</Text>
        </LinearGradient>
      </TouchableOpacity>

      <FlatList
        data={categories}
        keyExtractor={(c) => c.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={categories.length === 0 ? styles.empty : { paddingBottom: 40 }}
        ListEmptyComponent={
          <EmptyState iconName="pricetag-outline" title="No categories yet"
            message="Add categories to organise your expenses."
            actionLabel="Add Category" onAction={openAdd} />
        }
      />

      {/* Add / Edit Modal */}
      <Modal visible={modalVisible} transparent animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editTarget ? 'Edit Category' : 'New Category'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={22} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.labelRow}>
              <Ionicons name="text-outline" size={13} color={COLORS.textMuted} />
              <Text style={styles.fieldLabel}>Name *</Text>
            </View>
            <TextInput
              style={[styles.input, touched.name && errors.name && styles.inputErr]}
              placeholder="e.g. Food & Dining" placeholderTextColor="#C4B5FD"
              value={values.name} onChangeText={(v) => handleChange('name', v)}
              onBlur={() => handleBlur('name')} maxLength={30} />
            {touched.name && errors.name
              ? <Text style={styles.errText}>{errors.name}</Text> : null}

            <Text style={[styles.fieldLabel, { marginTop: 20, marginBottom: 10 }]}>Colour</Text>
            <View style={styles.colorGrid}>
              {CATEGORY_COLORS.map((c) => (
                <TouchableOpacity key={c}
                  style={[styles.swatch, { backgroundColor: c },
                    values.color === c && styles.swatchSelected]}
                  onPress={() => handleChange('color', c)}>
                  {values.color === c
                    ? <Ionicons name="checkmark" size={14} color="#fff" /> : null}
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.saveBtn, saving && styles.btnDim]}
                onPress={handleSave} disabled={saving}>
                <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={styles.saveBtnGradient}>
                  {saving ? <ActivityIndicator color="#fff" size="small" />
                    : <Text style={styles.saveBtnText}>{editTarget ? 'Update' : 'Save'}</Text>}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <ConfirmModal visible={!!deleteTarget} title="Delete Category?"
        message={`"${deleteTarget?.name}" will be permanently removed.`}
        onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: COLORS.background },
  addBtn:        { margin: 16, borderRadius: 16, overflow: 'hidden' },
  addBtnGradient:{ paddingVertical: 15, flexDirection: 'row',
    justifyContent: 'center', alignItems: 'center', gap: 8 },
  addBtnText:    { color: '#fff', fontWeight: '800', fontSize: 15 },
  row:           { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 5,
    borderRadius: 16, padding: 14, gap: 12,
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  iconCircle:    { width: 42, height: 42, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center' },
  rowInfo:       { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  catName:       { fontSize: 15, fontWeight: '700', color: COLORS.text },
  colorDot:      { width: 8, height: 8, borderRadius: 4 },
  actionBtn:     { padding: 6 },
  empty:         { flex: 1, minHeight: 400 },
  // Modal
  overlay:       { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalBox:      { backgroundColor: '#fff', borderTopLeftRadius: 28,
    borderTopRightRadius: 28, padding: 24 },
  modalHeader:   { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 20 },
  modalTitle:    { fontSize: 18, fontWeight: '800', color: COLORS.text },
  labelRow:      { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 7 },
  fieldLabel:    { fontSize: 13, fontWeight: '600', color: COLORS.text },
  input:         { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 14,
    backgroundColor: '#FAFAFF', color: COLORS.text, fontWeight: '500' },
  inputErr:      { borderColor: COLORS.error },
  errText:       { fontSize: 12, color: COLORS.error, marginTop: 5, fontWeight: '500' },
  colorGrid:     { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  swatch:        { width: 38, height: 38, borderRadius: 19,
    justifyContent: 'center', alignItems: 'center' },
  swatchSelected:{ borderWidth: 3, borderColor: COLORS.text },
  modalActions:  { flexDirection: 'row', gap: 12, marginTop: 24 },
  cancelBtn:     { flex: 1, paddingVertical: 14, borderRadius: 14,
    borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center' },
  cancelBtnText: { fontSize: 14, fontWeight: '700', color: COLORS.textMuted },
  saveBtn:       { flex: 1, borderRadius: 14, overflow: 'hidden' },
  btnDim:        { opacity: 0.7 },
  saveBtnGradient:{ paddingVertical: 14, alignItems: 'center' },
  saveBtnText:   { color: '#fff', fontWeight: '800', fontSize: 14 },
});

export default CategoriesScreen;
