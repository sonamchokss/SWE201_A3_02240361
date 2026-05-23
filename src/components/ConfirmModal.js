import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

const ConfirmModal = ({
  visible, title = 'Are you sure?', message = '',
  confirmLabel = 'Delete', cancelLabel = 'Cancel',
  onConfirm, onCancel, destructive = true,
}) => (
  <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
    <View style={styles.overlay}>
      <View style={styles.box}>
        <View style={[styles.iconWrap, destructive && styles.iconWrapRed]}>
          <Ionicons
            name={destructive ? 'trash-outline' : 'checkmark-outline'}
            size={26} color={destructive ? COLORS.error : COLORS.primary} />
        </View>
        <Text style={styles.title}>{title}</Text>
        {message ? <Text style={styles.msg}>{message}</Text> : null}
        <View style={styles.row}>
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
            <Text style={styles.cancelText}>{cancelLabel}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.confirmBtn, destructive && styles.destructBtn]}
            onPress={onConfirm}>
            <Text style={styles.confirmText}>{confirmLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay:     { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center', padding: 32 },
  box:         { backgroundColor: '#fff', borderRadius: 24,
    padding: 24, width: '100%', alignItems: 'center', gap: 10 },
  iconWrap:    { width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#EDE9FE', justifyContent: 'center', alignItems: 'center' },
  iconWrapRed: { backgroundColor: COLORS.errorLight },
  title:       { fontSize: 17, fontWeight: '800', color: COLORS.text },
  msg:         { fontSize: 14, color: COLORS.textMuted, lineHeight: 20, textAlign: 'center' },
  row:         { flexDirection: 'row', gap: 12, marginTop: 8, width: '100%' },
  cancelBtn:   { flex: 1, paddingVertical: 13, borderRadius: 12,
    borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center' },
  cancelText:  { fontSize: 14, fontWeight: '600', color: COLORS.textMuted },
  confirmBtn:  { flex: 1, paddingVertical: 13, borderRadius: 12,
    backgroundColor: COLORS.primary, alignItems: 'center' },
  destructBtn: { backgroundColor: COLORS.error },
  confirmText: { fontSize: 14, fontWeight: '700', color: '#fff' },
});

export default ConfirmModal;
