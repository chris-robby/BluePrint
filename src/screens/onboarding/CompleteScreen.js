import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { Button, Card } from '../../components';
import { useApp } from '../../context/AppContext';

export default function CompleteScreen({ navigation, route }) {
  const { goalInput, specificGoal, measureGoal, deadline, tasks, rules } = route.params;
  const { addGoal, completeOnboarding } = useApp();

  const handleGoToDashboard = () => {
    // Create the goal
    const newGoal = addGoal({
      title: specificGoal,
      originalGoal: goalInput,
      description: `By ${deadline}, I will ${specificGoal.toLowerCase()} by ${measureGoal.toLowerCase()}.`,
      deadline,
      tasks: tasks.map((t, i) => ({ ...t, id: `task-${i + 1}` })),
      rules: rules.map((r, i) => ({ ...r, id: `rule-${i + 1}` })),
      icon: '🏃',
    });

    // Complete onboarding
    completeOnboarding();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <Text style={styles.successEmoji}>✓</Text>
        </View>

        <Text style={styles.title}>You're All Set!</Text>
        <Text style={styles.subtitle}>
          Your first goal is ready.{'\n'}The system is in place.
        </Text>

        <Card style={styles.summaryCard}>
          <Text style={styles.cardLabel}>YOUR GOAL</Text>
          <Text style={styles.goalTitle}>🏃 {specificGoal}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Tasks</Text>
              <Text style={[styles.statValue, { color: COLORS.accent.primary }]}>
                {tasks.length}
              </Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>If-Then Rules</Text>
              <Text style={[styles.statValue, { color: COLORS.accent.secondary }]}>
                {rules.length}
              </Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Days</Text>
              <Text style={styles.statValue}>90</Text>
            </View>
          </View>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button
          title="Go to Dashboard"
          onPress={handleGoToDashboard}
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  successIcon: {
    width: 120,
    height: 120,
    backgroundColor: COLORS.success,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xxxl,
    ...SHADOWS.large,
  },
  successEmoji: {
    fontSize: 56,
    color: COLORS.text.primary,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.md,
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.lg,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: SPACING.xxxl,
  },
  summaryCard: {
    width: '100%',
    alignItems: 'flex-start',
  },
  cardLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
  goalTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.xs,
  },
  statValue: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
});
