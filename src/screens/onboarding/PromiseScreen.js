import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Button, Card, DotIndicator } from '../../components';

const promises = [
  'Maximum 3 focused goals',
  'Daily actionable tasks',
  'Obstacle-proof plans',
  'Weekly progress reviews',
  '30/60/90 day cycles',
];

export default function PromiseScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What You'll Get</Text>

        <View style={styles.list}>
          {promises.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <Card style={styles.quoteCard}>
          <Text style={styles.quote}>
            No motivation needed.{'\n'}Just follow the system.
          </Text>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button
          title="Next"
          onPress={() => navigation.navigate('Commitment')}
          size="lg"
          style={styles.button}
        />

        <DotIndicator total={4} current={2} style={styles.dots} />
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
    marginBottom: SPACING.xxxl,
  },
  list: {
    marginBottom: SPACING.xxl,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  checkmark: {
    width: 28,
    height: 28,
    backgroundColor: COLORS.success,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },
  listText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
  },
  quoteCard: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  quote: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    fontStyle: 'italic',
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
