export const colors = {
  primary: '#FACC15',
  primaryDark: '#EAB308',
  primaryLight: '#FEF3C7',
  accent: '#F97316',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#F1F5F9',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textDisabled: '#94A3B8',
  textInverse: '#111827',
  success: '#22C55E',
  warning: '#FACC15',
  error: '#F87171',
  info: '#60A5FA',
  shadowColor: '#0F172A',
} as const;

export type Colors = typeof colors;
