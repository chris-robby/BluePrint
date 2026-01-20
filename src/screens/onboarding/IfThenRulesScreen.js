import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, IfThenCard } from '../../components';

const suggestedRules = [
  { id: 1, if: 'I feel unmotivated', then: "I'll exercise for just 5 minutes" },
  { id: 2, if: 'I miss a day', then: "I'll resume immediately, no guilt" },
  { id: 3, if: "I'm traveling", then: "I'll do bodyweight exercises" },
  { id: 4, if: 'I feel hungry', then: "I'll drink water first" },
];

export default function IfThenRulesScreen({ navigation, route }) {
  const { goalInput, specificGoal, measureGoal, deadline, tasks } = route.params;
  const [selectedRules, setSelectedRules] = useState([1, 2]);

  const toggleRule = (id) => {
    setSelectedRules((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    const rules = suggestedRules
      .filter((r) => selectedRules.includes(r.id))
      .map((r) => ({ ...r, usedCount: 0 }));

    navigation.navigate('Complete', {
      goalInput,
      specificGoal,
      measureGoal,
      deadline,
      tasks,
      rules,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>5/5</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Plan for Obstacles</Text>
        <Text style={styles.subtitle}>
          Pre-decide what you'll do when things get hard.
        </Text>

        <Text style={styles.sectionLabel}>SELECT YOUR IF-THEN RULES</Text>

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

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Create Custom Rule</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Complete Setup"
          onPress={handleComplete}
          size="lg"
          disabled={selectedRules.length === 0}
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
  addButton: {
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.surface,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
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
