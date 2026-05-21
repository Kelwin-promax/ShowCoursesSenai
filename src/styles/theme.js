import { MD3LightTheme } from 'react-native-paper';

export const colors = {
  primary: '#003875',
  secondary: '#E8A000',
  background: '#F0F4F8',
  surface: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#5C6B7A',
  success: '#4CAF50',
  error: '#E53935',
  border: '#D0D9E3',
};

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.background,
    surface: colors.surface,
    onSurface: colors.text,
    outline: colors.border,
  },
};
