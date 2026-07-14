import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, KeyboardAvoidingView, Pressable, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import SectionTitle from '../components/SectionTitle';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = () => {
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.includes('@')) nextErrors.email = 'Enter a valid email.';
    if (password.length < 6) nextErrors.password = 'Password must be at least 6 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setMessage('Welcome back! Your session is secured.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : s(5)}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionTitle title="Login" subtitle="Access your secure workspace" />
          <InputField
            label="Email"
            value={email}
            placeholder="Enter your email"
            onChangeText={(text) => {
              setEmail(text);
              setMessage('');
            }}
            keyboardType="email-address"
            error={errors.email}
          />
          <InputField
            label="Password"
            value={password}
            placeholder="Enter your password"
            onChangeText={(text) => {
              setPassword(text);
              setMessage('');
            }}
            secureTextEntry
            error={errors.password}
          />
          <Pressable
            onPress={() => setMessage('Password reset link sent to your email.')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.forgot, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <PrimaryButton label="Login" onPress={handleLogin} fullWidth />
          <View style={styles.divider} />
          <PrimaryButton label="Continue with Google" onPress={() => setMessage('Google sign-in initiated.')} fullWidth variant="secondary" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: s(4),
    paddingBottom: s(8),
  },
  forgot: {
    alignSelf: 'flex-start',
    marginBottom: s(3),
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
  message: {
    marginBottom: s(4),
    fontSize: 13,
    fontWeight: '600',
    color: colors.success,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: s(4),
  },
});
