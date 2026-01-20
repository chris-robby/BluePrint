import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card, ProgressBar } from '../../components';

const taskBreakdown = [
  { name: 'Exercise', completed: 6, total: 7 },
  { name: 'Log meals', completed: 5, total: 7 },
  { name: 'Water', completed: 7, total: 7 },
  { name: 'Evening walk', completed: 4, total: 7 },
];

export default function WeeklyReviewScreen({ navigation }) {
  const executionRate = 71;
  const daysExecuted = 5;
  const totalDays = 7;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Weekly Review</Text>
        <Text style={styles.subtitle}>Week of Jan 13-19</Text>

        {/* Execution Rate Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>EXECUTION RATE</Text>
          <Text style={styles.executionRate}>{executionRate}%</Text>
          <ProgressBar
            progress={executionRate}
            height={12}
            style={styles.progressBar}
          />
          <Text style={styles.executionDetail}>
            {daysExecuted} of {totalDays} days fully executed
          </Text>
        </Card>

        {/* Task Breakdown Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>TASK BREAKDOWN</Text>
          {taskBreakdown.map((task, index) => (
            <View key={index} style={styles.taskRow}>
              <Text style={styles.taskName}>{task.name}</Text>
              <View style={styles.taskProgress}>
                <View style={styles.miniProgressBar}>
                  <View
                    style={[
                      styles.miniProgressFill,
                      { width: `${(task.completed / task.total) * 100}%` },
                    ]}
                  />
                </View>
                <Text style={styles.taskCount}>
                  {task.completed}/{task.total}
                </Text>
              </View>
            </View>
          ))}
        </Card>

        {/* Pattern Detected Card */}
        <Card style={styles.patternCard}>
          <Text style={styles.cardLabel}>PATTERN DETECTED</Text>
          <Text style={styles.patternIcon}>⚠️</Text>
          <Text style={styles.patternText}>
            You missed "Evening walk" 3 times this week, all on workdays.
          </Text>
          <Text style={styles.suggestionText}>
            Consider: Move to morning or reduce to 10 minutes?
          </Text>
        </Card>

        <Button
          title="Adjust Process"
          onPress={() => navigation.goBack()}
          size="lg"
          style={styles.adjustButton}
          icon={<Text style={styles.buttonIcon}>→</Text>}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  backButton: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.lg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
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
    marginBottom: SPACING.xxl,
  },
  card: {
    marginBottom: SPACING.lg,
  },
  cardLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.lg,
  },
  executionRate: {
    color: COLORS.text.primary,
    fontSize: 48,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  progressBar: {
    marginBottom: SPACING.md,
  },
  executionDetail: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  taskName: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
    flex: 1,
  },
  taskProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  miniProgressBar: {
    width: 80,
    height: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 4,
    overflow: 'hidden',
  },
  miniProgressFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 4,
  },
  taskCount: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    width: 30,
    textAlign: 'right',
  },
  patternCard: {
    marginBottom: SPACING.lg,
    borderColor: COLORS.warning,
  },
  patternIcon: {
    fontSize: 24,
    marginBottom: SPACING.sm,
  },
  patternText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  suggestionText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    fontStyle: 'italic',
  },
  adjustButton: {
    marginTop: SPACING.lg,
  },
  buttonIcon: {
    color: COLORS.background.primary,
    fontSize: FONT_SIZE.lg,
  },
});
