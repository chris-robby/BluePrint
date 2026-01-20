import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export const DotIndicator = ({
  total,
  current,
  activeColor = COLORS.accent.primary,
  inactiveColor = COLORS.surface,
  size = 8,
  spacing = SPACING.sm,
  style,
}) => {
  return (
    <View style={[styles.container, { gap: spacing }, style]}>
      {Array(total)
        .fill(0)
        .map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: i === current ? activeColor : inactiveColor,
              },
            ]}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {},
});

export default DotIndicator;
