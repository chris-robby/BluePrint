import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';

export const Card = ({
  children,
  onPress,
  variant = 'default', // 'default' | 'outlined' | 'dashed'
  style,
  highlighted = false,
}) => {
  const content = (
    <View
      style={[
        styles.card,
        variant === 'outlined' && styles.outlined,
        variant === 'dashed' && styles.dashed,
        highlighted && styles.highlighted,
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.surface,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderColor: COLORS.surface,
  },
  dashed: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.surface,
  },
  highlighted: {
    borderColor: COLORS.accent.primary,
  },
});

export default Card;
