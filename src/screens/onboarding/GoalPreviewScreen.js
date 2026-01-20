import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card } from '../../components';

const checks = ['Specific', 'Measurable', 'Time-bound'];

export default function GoalPreviewScreen({ navigation, route }) {
  const { goalInput, specificGoal, measureGoal, deadline } = route.params;

  const handleContinue = () => {
    navigation.navigate('ProcessTasks', {
      goalInput,
      specificGoal,
      measureGoal,
      deadline,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>3/5</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Your Harvard-Style Goal</Text>

        <Card highlighted style={styles.goalCard}>
          <Text style={styles.goalText}>
            "By <Text style={styles.highlight}>{deadline}</Text>, I will{' '}
            <Text style={styles.highlight}>{specificGoal.toLowerCase()}</Text> by{' '}
            {measureGoal.toLowerCase()}."
          </Text>

          <View style={styles.checkList}>
            {checks.map((check, index) => (
              <View key={index} style={styles.checkItem}>
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
                <Text style={styles.checkText}>{check}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button
          title="Looks Good"
          onPress={handleContinue}
          size="lg"
          style={styles.primaryButton}
        />
        <Button
          title="Edit Goal"
          onPress={() => navigation.goBack()}
          variant="secondary"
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
    marginBottom: SPACING.xxl,
  },
  goalCard: {
    padding: SPACING.xxl,
  },
  goalText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    lineHeight: 30,
    marginBottom: SPACING.xxl,
  },
  highlight: {
    color: COLORS.accent.primary,
  },
  checkList: {
    gap: SPACING.md,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  checkmark: {
    width: 24,
    height: 24,
    backgroundColor: COLORS.success,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
  },
  checkText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  primaryButton: {
    marginBottom: 0,
  },
});
