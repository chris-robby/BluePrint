import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../constants/theme';

export const IfThenCard = ({
  ifText,
  thenText,
  usedCount = 0,
  onPress,
  selected = false,
  selectable = false,
  style,
}) => {
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[
        styles.container,
        selected && styles.selected,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {selectable && (
        <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
          {selected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      )}
      <View style={styles.content}>
        <Text style={styles.ifText}>IF {ifText}</Text>
        <View style={styles.divider} />
        <Text style={styles.thenText}>THEN {thenText}</Text>
        {usedCount > 0 && (
          <Text style={styles.usedText}>✓ Used {usedCount} {usedCount === 1 ? 'time' : 'times'}</Text>
        )}
      </View>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.surface,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    gap: SPACING.md,
  },
  selected: {
    borderColor: COLORS.accent.primary,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.text.muted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxSelected: {
    backgroundColor: COLORS.accent.primary,
    borderColor: COLORS.accent.primary,
  },
  checkmark: {
    color: COLORS.background.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  ifText: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surface,
    marginVertical: SPACING.sm,
  },
  thenText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
  },
  usedText: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.md,
  },
});

export default IfThenCard;
