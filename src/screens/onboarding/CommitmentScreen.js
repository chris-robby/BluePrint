import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import { Button, DotIndicator } from '../../components';

export default function CommitmentScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>One Small Ask</Text>

        <Text style={styles.description}>
          This framework requires{'\n'}daily check-ins.
        </Text>

        <Text style={styles.highlight}>Just 2 minutes each day.</Text>

        <Text style={styles.question}>Can you commit to that?</Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Yes, I'm Ready"
          onPress={() => navigation.navigate('GoalInput')}
          size="lg"
          style={styles.button}
        />

        <Button
          title="Not Right Now"
          onPress={() => {}}
          variant="ghost"
          size="lg"
          style={styles.secondaryButton}
        />

        <DotIndicator total={4} current={3} style={styles.dots} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.xxl,
  },
  description: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.lg,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: SPACING.xxl,
  },
  highlight: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.xxl,
  },
  question: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  button: {
    marginBottom: SPACING.md,
  },
  secondaryButton: {
    marginBottom: SPACING.xxl,
  },
  dots: {
    paddingBottom: SPACING.lg,
  },
});
