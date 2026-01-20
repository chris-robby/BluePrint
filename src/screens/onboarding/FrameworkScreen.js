import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card, DotIndicator } from '../../components';

const frameworkItems = [
  {
    num: '1',
    title: 'Clear Goals',
    description: 'Written, specific, measurable',
  },
  {
    num: '2',
    title: 'Daily Systems',
    description: 'Process over outcomes',
  },
  {
    num: '3',
    title: 'If-Then Rules',
    description: 'Pre-planned responses',
  },
];

export default function FrameworkScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>The Harvard Framework</Text>

        {frameworkItems.map((item, index) => (
          <Card key={index} style={styles.card}>
            <View style={styles.cardContent}>
              <View style={styles.numberBadge}>
                <Text style={styles.number}>{item.num}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Next"
          onPress={() => navigation.navigate('Promise')}
          size="lg"
          style={styles.button}
        />

        <DotIndicator total={4} current={1} style={styles.dots} />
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
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xxxl,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: 'center',
    marginBottom: SPACING.xxxl,
  },
  card: {
    marginBottom: SPACING.md,
    padding: SPACING.xl,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  numberBadge: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.accent.primary,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    color: COLORS.background.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.semibold,
    marginBottom: SPACING.xs,
  },
  cardDescription: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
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
