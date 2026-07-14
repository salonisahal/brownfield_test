export const colors = {
  primary: '#FACC15',
  primaryDark: '#FDE68A',
  primaryLight: '#3A2F08',
  accent: '#F97316',
  background: '#0B0D12',
  surface: '#141821',
  card: '#1B202B',
  border: '#2A3140',
  textPrimary: '#F9FAFB',
  textSecondary: '#C7CED9',
  textDisabled: '#6B7280',
  textInverse: '#0B0D12',
  success: '#22C55E',
  warning: '#FACC15',
  error: '#F87171',
  info: '#60A5FA',
  shadowColor: '#000000',
} as const;

export type Colors = typeof colors;
