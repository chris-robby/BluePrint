import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Input } from '../../components';

export default function GoalRefineScreen({ navigation, route }) {
  const { goalInput } = route.params;
  const [specificGoal, setSpecificGoal] = useState('');
  const [measureGoal, setMeasureGoal] = useState('');
  const [deadline, setDeadline] = useState('March 31, 2026');

  const handleContinue = () => {
    navigation.navigate('GoalPreview', {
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
        <Text style={styles.stepIndicator}>2/5</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Let's make it specific</Text>
        <Text style={styles.subtitle}>Your goal: "{goalInput}"</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>What does success look like? Be specific.</Text>
          <TextInput
            style={styles.input}
            value={specificGoal}
            onChangeText={setSpecificGoal}
            placeholder="Lose 10kg / Run 5km / Sleep 7hrs nightly"
            placeholderTextColor={COLORS.text.muted}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>How will you measure it?</Text>
          <TextInput
            style={styles.input}
            value={measureGoal}
            onChangeText={setMeasureGoal}
            placeholder="Weekly weigh-in / Track with app"
            placeholderTextColor={COLORS.text.muted}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>By when?</Text>
          <TouchableOpacity style={styles.dateButton}>
            <Text style={styles.dateIcon}>📅</Text>
            <Text style={styles.dateText}>{deadline}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          size="lg"
          disabled={!specificGoal.trim() || !measureGoal.trim()}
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
  dateButton: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  dateIcon: {
    fontSize: FONT_SIZE.lg,
  },
  dateText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.lg,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
});
