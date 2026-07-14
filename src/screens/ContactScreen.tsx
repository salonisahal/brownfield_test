import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, KeyboardAvoidingView, Pressable, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import SectionTitle from '../components/SectionTitle';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const nextErrors: { [key: string]: string } = {};
    if (!name.trim()) nextErrors.name = 'Name is required.';
    if (!email.includes('@')) nextErrors.email = 'Enter a valid email.';
    if (!company.trim()) nextErrors.company = 'Company is required.';
    if (message.trim().length < 10) nextErrors.message = 'Message should be at least 10 characters.';

    setErrors(nextErrors);
    const isValid = Object.keys(nextErrors).length === 0;
    if (isValid) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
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
          <SectionTitle title="Contact" subtitle="Let us know how we can help" />
          <InputField
            label="Name"
            value={name}
            placeholder="Enter your name"
            onChangeText={(text) => {
              setName(text);
              setSubmitted(false);
            }}
            error={errors.name}
          />
          <InputField
            label="Email"
            value={email}
            placeholder="Enter your email"
            onChangeText={(text) => {
              setEmail(text);
              setSubmitted(false);
            }}
            keyboardType="email-address"
            error={errors.email}
          />
          <InputField
            label="Company"
            value={company}
            placeholder="Company name"
            onChangeText={(text) => {
              setCompany(text);
              setSubmitted(false);
            }}
            error={errors.company}
          />
          <InputField
            label="Message"
            value={message}
            placeholder="Tell us what you need"
            onChangeText={(text) => {
              setMessage(text);
              setSubmitted(false);
            }}
            multiline
            error={errors.message}
          />
          {submitted ? <Text style={styles.success}>Thanks! Our team will reach out shortly.</Text> : null}
          <PrimaryButton label="Submit" onPress={handleSubmit} fullWidth />
          <Pressable
            onPress={handleReset}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.reset, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.resetText}>Reset</Text>
          </Pressable>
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
  success: {
    marginBottom: s(4),
    fontSize: 13,
    fontWeight: '600',
    color: colors.success,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
  reset: {
    marginTop: s(3),
    alignItems: 'center',
    paddingVertical: s(3),
    borderRadius: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  resetText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
});
