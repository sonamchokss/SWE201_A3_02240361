import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

const EmptyState = ({
  iconName = 'cube-outline', title = 'Nothing here yet',
  message = '', actionLabel = null, onAction = null,
}) => (
  <View style={styles.wrap}>
    <View style={styles.iconCircle}>
      <Ionicons name={iconName} size={34} color={COLORS.primary} />
    </View>
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.msg}>{message}</Text> : null}
    {actionLabel && onAction ? (
      <TouchableOpacity style={styles.btn} onPress={onAction}>
        <Text style={styles.btnText}>{actionLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  wrap:       { flex: 1, justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 36, gap: 12 },
  iconCircle: { width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#EDE9FE', justifyContent: 'center',
    alignItems: 'center', marginBottom: 4 },
  title:      { fontSize: 18, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  msg:        { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', lineHeight: 22 },
  btn:        { marginTop: 8, backgroundColor: COLORS.primary,
    paddingHorizontal: 28, paddingVertical: 12, borderRadius: 24 },
  btnText:    { color: '#fff', fontWeight: '700', fontSize: 14 },
});

export default EmptyState;
