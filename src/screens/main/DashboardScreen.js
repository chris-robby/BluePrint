import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card, ProgressBar, TaskItem } from '../../components';
import { useApp } from '../../context/AppContext';

export default function DashboardScreen({ navigation }) {
  const { state, toggleTask } = useApp();
  const { goals, currentDay, streak } = state;

  // Get today's tasks from all goals
  const todaysTasks = goals.flatMap((goal) =>
    goal.tasks
      .filter((task) => task.frequency === 'Daily')
      .map((task) => ({ ...task, goalId: goal.id }))
  );

  const completedCount = todaysTasks.filter((t) => t.completed).length;
  const progress = todaysTasks.length > 0
    ? (completedCount / todaysTasks.length) * 100
    : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const userName = state.user?.name || 'Alex';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}, {userName}</Text>
          <Text style={styles.dayInfo}>Day {currentDay} of your journey</Text>
        </View>

        {/* Today's Focus Card */}
        <Card style={styles.focusCard}>
          <Text style={styles.focusLabel}>TODAY'S FOCUS</Text>
          <Text style={styles.focusProgress}>
            {completedCount}/{todaysTasks.length} tasks completed
          </Text>
          <ProgressBar
            progress={progress}
            height={8}
            style={styles.progressBar}
          />
          <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
        </Card>

        {/* Today's Tasks */}
        <Text style={styles.sectionTitle}>Today's Tasks</Text>

        {todaysTasks.length > 0 ? (
          todaysTasks.map((task) => (
            <TaskItem
              key={`${task.goalId}-${task.id}`}
              text={task.text}
              completed={task.completed}
              onPress={() => toggleTask(task.goalId, task.id)}
            />
          ))
        ) : (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>✓</Text>
            <Text style={styles.emptyTitle}>All done for today!</Text>
            <Text style={styles.emptySubtitle}>
              Rest well. Tomorrow we go again.
            </Text>
          </Card>
        )}

        {/* End Day Button */}
        <Button
          title="End Day & Reflect"
          onPress={() => navigation.navigate('DailyReflection')}
          size="lg"
          style={styles.endDayButton}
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
  greeting: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.xs,
  },
  dayInfo: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  focusCard: {
    marginBottom: SPACING.xxl,
  },
  focusLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
  focusProgress: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.md,
  },
  progressBar: {
    marginBottom: SPACING.sm,
  },
  progressPercent: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    textAlign: 'right',
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.lg,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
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
  endDayButton: {
    marginTop: SPACING.xxl,
  },
  buttonIcon: {
    color: COLORS.background.primary,
    fontSize: FONT_SIZE.lg,
  },
});
