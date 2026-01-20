import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { Button, Card } from '../../components';
import { useApp } from '../../context/AppContext';

const executionOptions = ['Yes', 'Some', 'No'];
const yesNoOptions = ['Yes', 'No'];

export default function DailyReflectionScreen({ navigation }) {
  const { state, addDailyReflection, updateStreak } = useApp();
  const [step, setStep] = useState(1);
  const [execution, setExecution] = useState(null);
  const [usedRules, setUsedRules] = useState(null);

  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleComplete = () => {
    addDailyReflection({
      execution,
      usedRules,
    });

    // Update streak if executed well
    if (execution === 'Yes' || execution === 'Some') {
      updateStreak((state.streak || 0) + 1);
    }

    setStep(2);
  };

  if (step === 2) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.completeContent}>
          <View style={styles.successIcon}>
            <Text style={styles.successEmoji}>✓</Text>
          </View>

          <Text style={styles.completeTitle}>Day {state.currentDay} Complete</Text>
          <Text style={styles.completeSubtitle}>You're building the habit.</Text>

          <Card style={styles.streakCard}>
            <Text style={styles.streakText}>🔥 {state.streak || 12} day streak</Text>
          </Card>

          <Text style={styles.weekInfo}>
            This week: 5/7 days executed fully
          </Text>

          <Text style={styles.motivationText}>Keep going. Systems work.</Text>

          <Button
            title="Back to Dashboard"
            onPress={() => navigation.goBack()}
            size="lg"
            style={styles.completeButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Daily Reflection</Text>
        <Text style={styles.date}>{currentDate}</Text>
        <Text style={styles.timeNote}>Quick check-in (2 min)</Text>

        {/* Execution Question */}
        <Card style={styles.questionCard}>
          <Text style={styles.question}>
            Did you execute today's process tasks?
          </Text>
          <View style={styles.optionsRow}>
            {executionOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.option,
                  execution === option && styles.optionSelected,
                ]}
                onPress={() => setExecution(option)}
              >
                <Text
                  style={[
                    styles.optionText,
                    execution === option && styles.optionTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* If-Then Rules Question */}
        <Card style={styles.questionCard}>
          <Text style={styles.question}>
            Did you use any If-Then rules today?
          </Text>
          <View style={styles.optionsRow}>
            {yesNoOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.option,
                  usedRules === option && styles.optionSelected,
                ]}
                onPress={() => setUsedRules(option)}
              >
                <Text
                  style={[
                    styles.optionText,
                    usedRules === option && styles.optionTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Button
          title="Complete Check-in"
          onPress={handleComplete}
          size="lg"
          disabled={!execution || !usedRules}
          style={styles.submitButton}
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
    justifyContent: 'flex-end',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  closeButton: {
    color: COLORS.text.secondary,
    fontSize: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.xs,
  },
  date: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.xs,
  },
  timeNote: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.xxl,
  },
  questionCard: {
    marginBottom: SPACING.lg,
  },
  question: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.lg,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  option: {
    flex: 1,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  optionSelected: {
    backgroundColor: COLORS.accent.primary,
  },
  optionText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
  },
  optionTextSelected: {
    color: COLORS.background.primary,
  },
  submitButton: {
    marginTop: SPACING.xl,
  },
  // Complete step styles
  completeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  successIcon: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.success,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xxl,
    ...SHADOWS.medium,
  },
  successEmoji: {
    fontSize: 40,
    color: COLORS.text.primary,
  },
  completeTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.sm,
  },
  completeSubtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.xxl,
  },
  streakCard: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.xxl,
  },
  streakText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },
  weekInfo: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.lg,
  },
  motivationText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.xxxl,
  },
  completeButton: {
    width: '100%',
  },
});
