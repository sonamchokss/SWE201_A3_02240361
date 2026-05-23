import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

const ErrorMessage = ({ message, onRetry = null }) => (
  <View style={styles.box}>
    <Ionicons name="warning-outline" size={26} color={COLORS.error} />
    <Text style={styles.msg}>{message}</Text>
    {onRetry && (
      <TouchableOpacity style={styles.btn} onPress={onRetry}>
        <Ionicons name="refresh-outline" size={14} color="#fff" />
        <Text style={styles.btnText}>Try Again</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  box:     { margin: 20, padding: 18, backgroundColor: COLORS.errorLight,
    borderRadius: 16, alignItems: 'center', gap: 10,
    borderWidth: 1, borderColor: '#FECACA' },
  msg:     { fontSize: 14, color: '#B91C1C', textAlign: 'center',
    lineHeight: 20, fontWeight: '500' },
  btn:     { flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.error, paddingHorizontal: 20,
    paddingVertical: 9, borderRadius: 20 },
  btnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});

export default ErrorMessage;
