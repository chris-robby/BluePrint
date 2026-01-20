import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card } from '../../components';

const examples = ['Get healthier', 'Start a side business', 'Learn a new skill'];

export default function GoalInputScreen({ navigation, route }) {
  const [goalInput, setGoalInput] = useState('');

  const handleContinue = () => {
    navigation.navigate('GoalRefine', { goalInput });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>1/5</Text>
      </View>

      <View style={styles.content}>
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

        <Text style={styles.examplesLabel}>Examples:</Text>
        {examples.map((example, index) => (
          <TouchableOpacity
            key={index}
            style={styles.exampleButton}
            onPress={() => setGoalInput(example)}
          >
            <Text style={styles.exampleText}>• {example}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          size="lg"
          disabled={!goalInput.trim()}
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
  examplesLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
    marginBottom: SPACING.md,
  },
  exampleButton: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.surface,
  },
  exampleText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
});
