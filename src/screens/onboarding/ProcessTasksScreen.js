import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Checkbox } from '../../components';

const suggestedTasks = [
  { id: 1, text: 'Exercise 30 min', frequency: 'Daily' },
  { id: 2, text: 'Log meals', frequency: 'Daily' },
  { id: 3, text: 'Weigh-in', frequency: 'Weekly' },
  { id: 4, text: 'Meal prep', frequency: 'Weekly' },
  { id: 5, text: 'Review progress', frequency: 'Weekly' },
];

export default function ProcessTasksScreen({ navigation, route }) {
  const { goalInput, specificGoal, measureGoal, deadline } = route.params;
  const [selectedTasks, setSelectedTasks] = useState([1, 2, 3]);

  const toggleTask = (id) => {
    setSelectedTasks((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const tasks = suggestedTasks
      .filter((t) => selectedTasks.includes(t.id))
      .map((t) => ({ ...t, completed: false }));

    navigation.navigate('IfThenRules', {
      goalInput,
      specificGoal,
      measureGoal,
      deadline,
      tasks,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>4/5</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Daily & Weekly Actions</Text>
        <Text style={styles.subtitle}>You control actions, not outcomes.</Text>

        <Text style={styles.sectionLabel}>SUGGESTED TASKS</Text>

        {suggestedTasks.map((task) => {
          const isSelected = selectedTasks.includes(task.id);
          const freqColors =
            task.frequency === 'Daily'
              ? { text: COLORS.accent.primary, bg: 'rgba(245,166,35,0.1)' }
              : { text: COLORS.accent.secondary, bg: 'rgba(78,205,196,0.1)' };

          return (
            <TouchableOpacity
              key={task.id}
              style={[styles.taskItem, isSelected && styles.taskItemSelected]}
              onPress={() => toggleTask(task.id)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.checkbox,
                  isSelected && styles.checkboxSelected,
                ]}
              >
                {isSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.taskText}>{task.text}</Text>
              <View style={[styles.badge, { backgroundColor: freqColors.bg }]}>
                <Text style={[styles.badgeText, { color: freqColors.text }]}>
                  {task.frequency}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add Custom Task</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          size="lg"
          disabled={selectedTasks.length === 0}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  backButton: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.lg,
  },
  stepIndicator: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.xxl,
  },
  sectionLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
  taskItem: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.surface,
  },
  taskItemSelected: {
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
  taskText: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
  },
  badge: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  badgeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
  },
  addButton: {
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginTop: SPACING.sm,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.surface,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
    paddingTop: SPACING.lg,
  },
});
