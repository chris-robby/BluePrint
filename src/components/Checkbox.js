import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants/theme';

export const Checkbox = ({
  checked,
  onPress,
  label,
  description,
  rightContent,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'square', // 'square' | 'circle'
  color = COLORS.accent.primary,
  style,
}) => {
  const getSize = () => {
    switch (size) {
      case 'sm':
        return 20;
      case 'md':
        return 24;
      case 'lg':
        return 28;
      default:
        return 24;
    }
  };

  const boxSize = getSize();

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.checkbox,
          {
            width: boxSize,
            height: boxSize,
            borderRadius: variant === 'circle' ? boxSize / 2 : BORDER_RADIUS.sm,
            backgroundColor: checked ? color : 'transparent',
            borderColor: checked ? color : COLORS.text.muted,
          },
        ]}
      >
        {checked && (
          <Text style={[styles.checkmark, { fontSize: boxSize * 0.6 }]}>
            ✓
          </Text>
        )}
      </View>
      {(label || description) && (
        <View style={styles.textContainer}>
          {label && <Text style={styles.label}>{label}</Text>}
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
      )}
      {rightContent}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  checkbox: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: COLORS.background.primary,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
  },
  description: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
});

export default Checkbox;
