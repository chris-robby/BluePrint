import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { Button, DotIndicator } from '../../components';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📐</Text>
        </View>

        <Text style={styles.title}>BluePrint</Text>

        <Text style={styles.quote}>
          "Goals don't create success.{'\n'}Systems do."
        </Text>

        <Text style={styles.subtitle}>
          Transform your ambitions{'\n'}into daily execution.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Framework')}
          size="lg"
          style={styles.button}
        />

        <DotIndicator total={4} current={0} style={styles.dots} />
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
  iconContainer: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.accent.primary,
    borderRadius: BORDER_RADIUS.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xxxl,
    ...SHADOWS.accent,
  },
  icon: {
    fontSize: 48,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.display,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.sm,
  },
  quote: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.lg,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  subtitle: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  button: {
    marginBottom: SPACING.xxl,
  },
  dots: {
    paddingBottom: SPACING.lg,
  },
});
