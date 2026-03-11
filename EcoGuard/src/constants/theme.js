// src/constants/theme.js

export const COLORS = {
  primary: '#2E7D32',
  primaryLight: '#4CAF50',
  primaryPale: '#81C784',
  primaryDark: '#1B5E20',
  accent: '#388E3C',
  accentTeal: '#00897B',

  background: '#F1F8E9',
  card: '#FFFFFF',
  surface: '#F9FBF9',

  text: '#1B2A1C',
  textMuted: '#5a7a5c',
  textLight: '#8aab8c',

  danger: '#D32F2F',
  dangerLight: '#FFEBEE',
  successLight: '#E8F5E9',
  warning: '#F57F17',
  warningLight: '#FFF8E1',

  white: '#FFFFFF',
  black: '#000000',
  border: '#C8E6C9',
  divider: '#E8F5E9',

  navBg: '#FFFFFF',
  navBorder: '#e0f0e0',
  overlay: 'rgba(0,0,0,0.5)',
};

export const FONTS = {
  heading: 'Nunito_900Black',
  headingBold: 'Nunito_800ExtraBold',
  subheading: 'Nunito_700Bold',
  body: 'Poppins_400Regular',
  bodyMedium: 'Poppins_500Medium',
  bodySemiBold: 'Poppins_600SemiBold',
};

export const SIZES = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  huge: 36,

  radiusSm: 8,
  radius: 14,
  radiusLg: 20,
  radiusXl: 28,

  paddingSm: 8,
  padding: 16,
  paddingLg: 24,

  navHeight: 64,
  headerHeight: 120,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  md: {
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 10,
  },
};
