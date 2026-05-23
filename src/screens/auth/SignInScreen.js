import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useAuthStore                from '../../store/useAuthStore';
import useForm                     from '../../hooks/useForm';
import { validateAuth }            from '../../utils/validators';
import { COLORS, ASYNC_USERS_KEY } from '../../utils/constants';

const SignInScreen = ({ navigation }) => {
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);

  const { values, errors, touched, handleChange, handleBlur, validateAll } =
    useForm({ email: '', password: '' }, (v) => validateAuth(v, false));

  const handleSignIn = async () => {
    if (!validateAll()) return;
    setLoading(true);
    try {
      const stored = await AsyncStorage.getItem(ASYNC_USERS_KEY);
      const users  = stored ? JSON.parse(stored) : [];
      const found  = users.find(
        (u) => u.email.toLowerCase() === values.email.toLowerCase()
          && u.password === values.password
      );
      if (!found) { Alert.alert('Sign In Failed', 'Invalid email or password.'); return; }
      const token = `token_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      signIn({ name: found.name, email: found.email }, token);
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* Gradient hero */}
          <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.hero}>
            <View style={styles.logoWrap}>
              <Ionicons name="wallet" size={32} color="#fff" />
            </View>
            <Text style={styles.appName}>Expense Tracker</Text>
            <Text style={styles.tagline}>Take control of your finances</Text>
          </LinearGradient>

          {/* White card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardSub}>Sign in to continue</Text>

            <Field label="Email" icon="mail-outline" error={touched.email && errors.email}>
              <TextInput
                style={[styles.input, touched.email && errors.email && styles.inputErr]}
                placeholder="you@example.com" placeholderTextColor="#C4B5FD"
                value={values.email} onChangeText={(v) => handleChange('email', v)}
                onBlur={() => handleBlur('email')}
                keyboardType="email-address" autoCapitalize="none" />
            </Field>

            <Field label="Password" icon="lock-closed-outline" error={touched.password && errors.password}>
              <View>
                <TextInput
                  style={[styles.input, styles.passInput,
                    touched.password && errors.password && styles.inputErr]}
                  placeholder="••••••••" placeholderTextColor="#C4B5FD"
                  value={values.password} onChangeText={(v) => handleChange('password', v)}
                  onBlur={() => handleBlur('password')}
                  secureTextEntry={!showPass} />
                <TouchableOpacity style={styles.eye} onPress={() => setShowPass(!showPass)}>
                  <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'}
                    size={18} color={COLORS.textMuted} />
                </TouchableOpacity>
              </View>
            </Field>

            <TouchableOpacity style={[styles.btn, loading && styles.btnDim]}
              onPress={handleSignIn} disabled={loading}>
              <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={styles.btnGradient}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.btnText}>Sign In</Text>}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.linkText}>
                Don't have an account?{' '}
                <Text style={styles.linkBold}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const Field = ({ label, icon, error, children }) => (
  <View style={{ marginBottom: 16 }}>
    <View style={styles.labelRow}>
      <Ionicons name={icon} size={13} color={COLORS.textMuted} />
      <Text style={styles.label}>{label}</Text>
    </View>
    {children}
    {error ? <Text style={styles.errText}>{error}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  root:        { flex: 1, backgroundColor: COLORS.background },
  scroll:      { flexGrow: 1 },
  hero:        { paddingTop: 52, paddingBottom: 48, alignItems: 'center', gap: 8 },
  logoWrap:    { width: 68, height: 68, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  appName:     { fontSize: 26, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
  tagline:     { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  card:        { backgroundColor: '#fff', borderTopLeftRadius: 32,
    borderTopRightRadius: 32, flex: 1, padding: 28, paddingTop: 30,
    marginTop: -20 },
  cardTitle:   { fontSize: 22, fontWeight: '800', color: COLORS.text },
  cardSub:     { fontSize: 14, color: COLORS.textMuted, marginTop: 4, marginBottom: 24 },
  labelRow:    { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 7 },
  label:       { fontSize: 13, fontWeight: '600', color: COLORS.text },
  input:       { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 14,
    backgroundColor: '#FAFAFF', color: COLORS.text, fontWeight: '500' },
  passInput:   { paddingRight: 44 },
  eye:         { position: 'absolute', right: 14, top: 13 },
  inputErr:    { borderColor: COLORS.error },
  errText:     { fontSize: 12, color: COLORS.error, marginTop: 5, fontWeight: '500' },
  btn:         { borderRadius: 16, overflow: 'hidden', marginTop: 8 },
  btnDim:      { opacity: 0.7 },
  btnGradient: { paddingVertical: 16, alignItems: 'center' },
  btnText:     { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.3 },
  link:        { alignItems: 'center', marginTop: 22 },
  linkText:    { fontSize: 14, color: COLORS.textMuted },
  linkBold:    { color: COLORS.primary, fontWeight: '700' },
});

export default SignInScreen;
