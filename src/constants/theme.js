// BluePrint Design System
// Based on APP_DESIGN_DOCUMENT.md

export const COLORS = {
  // Backgrounds
  background: {
    primary: '#1C1C1E',    // Deep Charcoal
    secondary: '#2C2C2E',  // Soft Black
  },

  // Surfaces
  surface: '#3A3A3C',      // Dark Gray (cards)

  // Accents
  accent: {
    primary: '#F5A623',    // Warm Amber
    secondary: '#4ECDC4',  // Soft Teal
  },

  // Status
  success: '#7CB342',      // Muted Green
  warning: '#FF8A65',      // Soft Orange
  error: '#FF6B6B',        // Red for destructive actions

  // Text
  text: {
    primary: '#F5F5F5',    // Off White
    secondary: '#A1A1A6',  // Light Gray
    muted: '#636366',      // Medium Gray
  },

  // Borders
  border: '#3A3A3C',
  borderFocused: '#F5A623',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FONT_SIZE = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 28,
  display: 36,
};

export const FONT_WEIGHT = {
  regular: 'normal',
  medium: '500',
  semibold: '600',
  bold: 'bold',
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 10,
  lg: 12,
  xl: 16,
  xxl: 20,
  full: 9999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  accent: {
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
};
