import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Card, ProgressBar, TaskItem, IfThenCard, Button } from '../../components';
import { useApp } from '../../context/AppContext';

export default function GoalDetailScreen({ navigation, route }) {
  const { goalId } = route.params;
  const { state, toggleTask } = useApp();
  const [activeTab, setActiveTab] = useState('tasks');

  const goal = state.goals.find((g) => g.id === goalId);

  if (!goal) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Goal not found</Text>
      </SafeAreaView>
    );
  }

  const dailyTasks = goal.tasks?.filter((t) => t.frequency === 'Daily') || [];
  const weeklyTasks = goal.tasks?.filter((t) => t.frequency === 'Weekly') || [];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>{goal.icon || '🎯'}</Text>
          <Text style={styles.title}>{goal.title}</Text>
        </View>
        <Text style={styles.description}>{goal.description}</Text>

        {/* Progress Card */}
        <Card style={styles.progressCard}>
          <Text style={styles.progressLabel}>PROGRESS</Text>
          <View style={styles.progressHeader}>
            <Text style={styles.progressPercent}>{goal.progress || 68}%</Text>
            <Text style={styles.progressDays}>Day {goal.dayNumber || 1} of 90</Text>
          </View>
          <ProgressBar
            progress={goal.progress || 68}
            height={8}
            style={styles.progressBar}
          />
          <Text style={styles.progressDetail}>
            Current: 75kg → 72kg | Target: 65kg
          </Text>
        </Card>

        {/* Tab Buttons */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'tasks' && styles.tabActive]}
            onPress={() => setActiveTab('tasks')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'tasks' && styles.tabTextActive,
              ]}
            >
              Process Tasks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'rules' && styles.tabActive]}
            onPress={() => setActiveTab('rules')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'rules' && styles.tabTextActive,
              ]}
            >
              If-Then Rules
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'tasks' ? (
          <>
            {dailyTasks.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Daily Tasks</Text>
                {dailyTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    text={task.text}
                    completed={task.completed}
                    frequency="Daily"
                    onPress={() => toggleTask(goal.id, task.id)}
                  />
                ))}
              </>
            )}

            {weeklyTasks.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
                  Weekly Tasks
                </Text>
                {weeklyTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    text={task.text}
                    completed={task.completed}
                    frequency="Weekly"
                    onPress={() => toggleTask(goal.id, task.id)}
                  />
                ))}
              </>
            )}
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Your If-Then Rules</Text>
            {goal.rules?.map((rule) => (
              <IfThenCard
                key={rule.id}
                ifText={rule.if}
                thenText={rule.then}
                usedCount={rule.usedCount || 0}
              />
            ))}

            <TouchableOpacity style={styles.addButton}>
              <Text style={styles.addButtonText}>+ Add New If-Then Rule</Text>
            </TouchableOpacity>
          </>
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
  backButton: {
    paddingVertical: SPACING.lg,
  },
  backButtonText: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },
  description: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  progressCard: {
    marginBottom: SPACING.xl,
  },
  progressLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: SPACING.md,
  },
  progressPercent: {
    color: COLORS.accent.primary,
    fontSize: 32,
    fontWeight: FONT_WEIGHT.bold,
  },
  progressDays: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  progressBar: {
    marginBottom: SPACING.md,
  },
  progressDetail: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surface,
  },
  tabActive: {
    backgroundColor: COLORS.accent.primary,
    borderColor: COLORS.accent.primary,
  },
  tabText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  tabTextActive: {
    color: COLORS.background.primary,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.md,
  },
  addButton: {
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.surface,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
  },
  errorText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    textAlign: 'center',
    marginTop: SPACING.xxxl,
  },
});
