import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../constants/theme';
import ProgressBar from './ProgressBar';

export const GoalCard = ({
  icon,
  title,
  dayNumber,
  progress,
  dueDate,
  onPress,
  style,
}) => {
  const getProgressColor = () => {
    if (progress >= 70) return COLORS.success;
    if (progress >= 40) return COLORS.warning;
    return COLORS.error;
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.subtitle}>
        Day {dayNumber} • {progress}% on track
      </Text>
      <ProgressBar
        progress={progress}
        height={6}
        color={getProgressColor()}
        style={styles.progress}
      />
      <Text style={styles.dueDate}>Due: {dueDate}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.surface,
    marginBottom: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.md,
  },
  progress: {
    marginBottom: SPACING.md,
  },
  dueDate: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
  },
});

export default GoalCard;
