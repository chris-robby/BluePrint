import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../constants/theme';

export const Button = ({
  title,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'danger'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  loading = false,
  icon,
  style,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return COLORS.surface;
    switch (variant) {
      case 'primary':
        return COLORS.accent.primary;
      case 'secondary':
        return 'transparent';
      case 'ghost':
        return 'transparent';
      case 'danger':
        return COLORS.error;
      default:
        return COLORS.accent.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return COLORS.text.muted;
    switch (variant) {
      case 'primary':
        return COLORS.background.primary;
      case 'secondary':
        return COLORS.accent.primary;
      case 'ghost':
        return COLORS.text.secondary;
      case 'danger':
        return COLORS.text.primary;
      default:
        return COLORS.background.primary;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.lg };
      case 'md':
        return { paddingVertical: SPACING.md + 2, paddingHorizontal: SPACING.xl };
      case 'lg':
        return { paddingVertical: SPACING.lg + 2, paddingHorizontal: SPACING.xxl };
      default:
        return { paddingVertical: SPACING.md + 2, paddingHorizontal: SPACING.xl };
    }
  };

  const getBorderStyle = () => {
    if (variant === 'secondary') {
      return {
        borderWidth: 1,
        borderColor: disabled ? COLORS.surface : COLORS.accent.primary,
      };
    }
    if (variant === 'ghost') {
      return {
        borderWidth: 1,
        borderColor: COLORS.surface,
      };
    }
    return {};
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        getPadding(),
        getBorderStyle(),
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.lg,
    gap: SPACING.sm,
  },
  text: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
  },
});

export default Button;
