import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card, IfThenCard } from '../../components';
import { useApp } from '../../context/AppContext';

const suggestedTasks = [
  { id: 1, text: 'Exercise 30 min', frequency: 'Daily' },
  { id: 2, text: 'Log meals', frequency: 'Daily' },
  { id: 3, text: 'Weigh-in', frequency: 'Weekly' },
  { id: 4, text: 'Meal prep', frequency: 'Weekly' },
];

const suggestedRules = [
  { id: 1, if: 'I feel unmotivated', then: "I'll exercise for just 5 minutes" },
  { id: 2, if: 'I miss a day', then: "I'll resume immediately, no guilt" },
];

export default function GoalCreationScreen({ navigation }) {
  const { addGoal } = useApp();
  const [step, setStep] = useState(1);
  const [goalInput, setGoalInput] = useState('');
  const [specificGoal, setSpecificGoal] = useState('');
  const [measureGoal, setMeasureGoal] = useState('');
  const [deadline, setDeadline] = useState('March 31, 2026');
  const [selectedTasks, setSelectedTasks] = useState([1, 2, 3]);
  const [selectedRules, setSelectedRules] = useState([1, 2]);

  const toggleTask = (id) => {
    setSelectedTasks((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const toggleRule = (id) => {
    setSelectedRules((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, r]
    );
  };

  const handleCreate = () => {
    const tasks = suggestedTasks
      .filter((t) => selectedTasks.includes(t.id))
      .map((t) => ({ ...t, completed: false }));

    const rules = suggestedRules
      .filter((r) => selectedRules.includes(r.id))
      .map((r) => ({ ...r, usedCount: 0 }));

    addGoal({
      title: specificGoal || goalInput,
      originalGoal: goalInput,
      description: `By ${deadline}, I will ${specificGoal.toLowerCase()} by ${measureGoal.toLowerCase()}.`,
      deadline,
      tasks: tasks.map((t, i) => ({ ...t, id: `task-${Date.now()}-${i}` })),
      rules: rules.map((r, i) => ({ ...r, id: `rule-${Date.now()}-${i}` })),
      icon: '🎯',
    });

    navigation.goBack();
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <Text style={styles.title}>What do you want to achieve?</Text>
            <Text style={styles.subtitle}>
              Don't overthink it. We'll refine it together.
            </Text>

            <Card style={styles.inputCard}>
              <Text style={styles.inputLabel}>I want to...</Text>
              <TextInput
                style={styles.textInput}
                value={goalInput}
                onChangeText={setGoalInput}
                placeholder="Enter your goal here..."
                placeholderTextColor={COLORS.text.muted}
                multiline
              />
            </Card>

            <Button
              title="Continue"
              onPress={() => setStep(2)}
              size="lg"
              disabled={!goalInput.trim()}
              style={styles.continueButton}
            />
          </>
        );

      case 2:
        return (
          <>
            <Text style={styles.title}>Let's make it specific</Text>
            <Text style={styles.subtitle}>Your goal: "{goalInput}"</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>What does success look like?</Text>
              <TextInput
                style={styles.input}
                value={specificGoal}
                onChangeText={setSpecificGoal}
                placeholder="Lose 10kg / Run 5km"
                placeholderTextColor={COLORS.text.muted}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>How will you measure it?</Text>
              <TextInput
                style={styles.input}
                value={measureGoal}
                onChangeText={setMeasureGoal}
                placeholder="Weekly weigh-in"
                placeholderTextColor={COLORS.text.muted}
              />
            </View>

            <Button
              title="Continue"
              onPress={() => setStep(3)}
              size="lg"
              disabled={!specificGoal.trim() || !measureGoal.trim()}
              style={styles.continueButton}
            />
          </>
        );

      case 3:
        return (
          <>
            <Text style={styles.title}>Daily & Weekly Actions</Text>

            {suggestedTasks.map((task) => {
              const isSelected = selectedTasks.includes(task.id);
              return (
                <TouchableOpacity
                  key={task.id}
                  style={[styles.taskItem, isSelected && styles.taskItemSelected]}
                  onPress={() => toggleTask(task.id)}
                >
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={styles.taskText}>{task.text}</Text>
                  <Text style={styles.taskFreq}>{task.frequency}</Text>
                </TouchableOpacity>
              );
            })}

            <Button
              title="Continue"
              onPress={() => setStep(4)}
              size="lg"
              style={styles.continueButton}
            />
          </>
        );

      case 4:
        return (
          <>
            <Text style={styles.title}>Plan for Obstacles</Text>

            {suggestedRules.map((rule) => (
              <IfThenCard
                key={rule.id}
                ifText={rule.if}
                thenText={rule.then}
                selected={selectedRules.includes(rule.id)}
                selectable
                onPress={() => toggleRule(rule.id)}
              />
            ))}

            <Button
              title="Create Goal"
              onPress={handleCreate}
              size="lg"
              style={styles.continueButton}
            />
          </>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => (step > 1 ? setStep(step - 1) : navigation.goBack())}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>{step}/4</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStep()}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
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
  inputCard: {
    marginBottom: SPACING.xxl,
  },
  inputLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.sm,
  },
  textInput: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputGroup: {
    marginBottom: SPACING.xl,
  },
  label: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    borderWidth: 1,
    borderColor: COLORS.surface,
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
  taskFreq: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
  },
  continueButton: {
    marginTop: SPACING.xl,
  },
});
