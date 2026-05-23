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

const FIELDS = [
  { key: 'name',            label: 'Full Name',        icon: 'person-outline',      placeholder: 'Your name',        secure: false, keyboard: 'default',       cap: 'words' },
  { key: 'email',           label: 'Email',            icon: 'mail-outline',        placeholder: 'you@example.com', secure: false, keyboard: 'email-address', cap: 'none'  },
  { key: 'password',        label: 'Password',         icon: 'lock-closed-outline', placeholder: '••••••••',        secure: true,  keyboard: 'default',       cap: 'none'  },
  { key: 'confirmPassword', label: 'Confirm Password', icon: 'lock-closed-outline', placeholder: '••••••••',        secure: true,  keyboard: 'default',       cap: 'none'  },
];

const SignUpScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);

  const { values, errors, touched, handleChange, handleBlur, validateAll } =
    useForm({ name: '', email: '', password: '', confirmPassword: '' }, (v) => validateAuth(v, true));

  const handleSignUp = async () => {
    if (!validateAll()) return;
    setLoading(true);
    try {
      const stored = await AsyncStorage.getItem(ASYNC_USERS_KEY);
      const users  = stored ? JSON.parse(stored) : [];
      if (users.find((u) => u.email.toLowerCase() === values.email.toLowerCase())) {
        Alert.alert('Sign Up Failed', 'An account with this email already exists.');
        return;
      }
      const newUser = { name: values.name, email: values.email, password: values.password };
      await AsyncStorage.setItem(ASYNC_USERS_KEY, JSON.stringify([...users, newUser]));
      const token = `token_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      signIn({ name: newUser.name, email: newUser.email }, token);
    } catch {
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.hero}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
            <View style={styles.logoWrap}>
              <Ionicons name="person-add" size={30} color="#fff" />
            </View>
            <Text style={styles.appName}>Create Account</Text>
            <Text style={styles.tagline}>Join and start tracking today</Text>
          </LinearGradient>

          <View style={styles.card}>
            {FIELDS.map(({ key, label, icon, placeholder, secure, keyboard, cap }) => (
              <View key={key} style={{ marginBottom: 16 }}>
                <View style={styles.labelRow}>
                  <Ionicons name={icon} size={13} color={COLORS.textMuted} />
                  <Text style={styles.label}>{label}</Text>
                </View>
                <TextInput
                  style={[styles.input, touched[key] && errors[key] && styles.inputErr]}
                  placeholder={placeholder} placeholderTextColor="#C4B5FD"
                  value={values[key]} onChangeText={(v) => handleChange(key, v)}
                  onBlur={() => handleBlur(key)}
                  secureTextEntry={secure} keyboardType={keyboard} autoCapitalize={cap} />
                {touched[key] && errors[key]
                  ? <Text style={styles.errText}>{errors[key]}</Text> : null}
              </View>
            ))}

            <TouchableOpacity style={[styles.btn, loading && styles.btnDim]}
              onPress={handleSignUp} disabled={loading}>
              <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={styles.btnGradient}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.btnText}>Create Account</Text>}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.linkText}>
                Already have an account?{' '}
                <Text style={styles.linkBold}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root:        { flex: 1, backgroundColor: COLORS.background },
  scroll:      { flexGrow: 1 },
  hero:        { paddingTop: 48, paddingBottom: 48, alignItems: 'center', gap: 8 },
  backBtn:     { position: 'absolute', top: 48, left: 20, padding: 4 },
  logoWrap:    { width: 64, height: 64, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  appName:     { fontSize: 24, fontWeight: '800', color: '#fff' },
  tagline:     { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  card:        { backgroundColor: '#fff', borderTopLeftRadius: 32,
    borderTopRightRadius: 32, flex: 1, padding: 28, paddingTop: 30, marginTop: -20 },
  labelRow:    { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 7 },
  label:       { fontSize: 13, fontWeight: '600', color: COLORS.text },
  input:       { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 14,
    backgroundColor: '#FAFAFF', color: COLORS.text, fontWeight: '500' },
  inputErr:    { borderColor: COLORS.error },
  errText:     { fontSize: 12, color: COLORS.error, marginTop: 5, fontWeight: '500' },
  btn:         { borderRadius: 16, overflow: 'hidden', marginTop: 8 },
  btnDim:      { opacity: 0.7 },
  btnGradient: { paddingVertical: 16, alignItems: 'center' },
  btnText:     { color: '#fff', fontWeight: '800', fontSize: 16 },
  link:        { alignItems: 'center', marginTop: 22 },
  linkText:    { fontSize: 14, color: COLORS.textMuted },
  linkBold:    { color: COLORS.primary, fontWeight: '700' },
});

export default SignUpScreen;
