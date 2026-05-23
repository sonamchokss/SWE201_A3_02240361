import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

const LoadingSpinner = ({ message = 'Loading…', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <View style={styles.fullScreen}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.msg}>{message}</Text>
      </View>
    );
  }
  return (
    <View style={styles.inline}>
      <ActivityIndicator size="small" color={COLORS.primary} />
      {message ? <Text style={styles.inlineMsg}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreen: { flex: 1, justifyContent: 'center', alignItems: 'center',
    backgroundColor: COLORS.background, gap: 14 },
  msg:        { fontSize: 14, color: COLORS.textMuted, marginTop: 8, fontWeight: '500' },
  inline:     { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', padding: 20, gap: 10 },
  inlineMsg:  { fontSize: 14, color: COLORS.textMuted, fontWeight: '500' },
});

export default LoadingSpinner;
