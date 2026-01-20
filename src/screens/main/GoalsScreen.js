import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { GoalCard, Card } from '../../components';
import { useApp } from '../../context/AppContext';

const MAX_GOALS = 3;

export default function GoalsScreen({ navigation }) {
  const { state } = useApp();
  const { goals } = state;

  const slotsUsed = goals.length;
  const slotsRemaining = MAX_GOALS - slotsUsed;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Goals</Text>
          <Text style={styles.subtitle}>
            {slotsUsed} of {MAX_GOALS} slots used
          </Text>
        </View>

        {/* Goal Cards */}
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            icon={goal.icon || '🎯'}
            title={goal.title}
            dayNumber={goal.dayNumber || 1}
            progress={goal.progress || 68}
            dueDate={goal.deadline}
            onPress={() => navigation.navigate('GoalDetail', { goalId: goal.id })}
          />
        ))}

        {/* Add Goal Card */}
        {slotsRemaining > 0 && (
          <TouchableOpacity
            style={styles.addGoalCard}
            onPress={() => navigation.navigate('GoalCreation')}
            activeOpacity={0.7}
          >
            <Text style={styles.addIcon}>+</Text>
            <Text style={styles.addText}>Add New Goal</Text>
            <Text style={styles.addSubtext}>
              ({slotsRemaining} slot{slotsRemaining !== 1 ? 's' : ''} remaining)
            </Text>
          </TouchableOpacity>
        )}

        {/* Empty State */}
        {goals.length === 0 && (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🎯</Text>
            <Text style={styles.emptyTitle}>No goals yet</Text>
            <Text style={styles.emptySubtitle}>
              The Harvard framework starts with clarity.
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: 100,
  },
  header: {
    marginBottom: SPACING.xxl,
    marginTop: SPACING.lg,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  addGoalCard: {
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  addIcon: {
    fontSize: 32,
    color: COLORS.text.muted,
    marginBottom: SPACING.sm,
  },
  addText: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
  },
  addSubtext: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    opacity: 0.7,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
    marginTop: SPACING.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
  },
});
