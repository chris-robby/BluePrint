import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants/theme';

export const TaskItem = ({
  text,
  completed = false,
  onPress,
  frequency, // 'Daily' | 'Weekly' | null
  style,
}) => {
  const getFrequencyColor = () => {
    switch (frequency) {
      case 'Daily':
        return { text: COLORS.accent.primary, bg: 'rgba(245,166,35,0.1)' };
      case 'Weekly':
        return { text: COLORS.accent.secondary, bg: 'rgba(78,205,196,0.1)' };
      default:
        return null;
    }
  };

  const freqColors = getFrequencyColor();

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.checkbox,
          completed && styles.checkboxCompleted,
        ]}
      >
        {completed && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </View>
      <Text
        style={[
          styles.text,
          completed && styles.textCompleted,
        ]}
      >
        {text}
      </Text>
      {freqColors && (
        <View style={[styles.badge, { backgroundColor: freqColors.bg }]}>
          <Text style={[styles.badgeText, { color: freqColors.text }]}>
            {frequency}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.surface,
    marginBottom: SPACING.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.accent.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: COLORS.accent.primary,
    borderColor: COLORS.accent.primary,
  },
  checkmark: {
    color: COLORS.background.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  text: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
  },
  textCompleted: {
    color: COLORS.text.muted,
    textDecorationLine: 'line-through',
  },
  badge: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '500',
  },
});

export default TaskItem;
