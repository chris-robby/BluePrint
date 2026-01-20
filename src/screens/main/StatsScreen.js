import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Card, ProgressBar } from '../../components';
import { useApp } from '../../context/AppContext';

export default function StatsScreen({ navigation }) {
  const { state } = useApp();
  const { streak } = state;

  // Mock data for stats
  const thisWeekExecution = 71;
  const lastWeekExecution = 65;
  const improvement = thisWeekExecution - lastWeekExecution;

  // Generate mock 30-day data
  const thirtyDayData = Array(30).fill(0).map(() => Math.random() > 0.3);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>Statistics</Text>

        {/* Overall Execution Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>OVERALL EXECUTION</Text>
          <View style={styles.executionRow}>
            <View style={styles.executionItem}>
              <Text style={styles.executionSubLabel}>This Week</Text>
              <Text style={styles.executionValue}>{thisWeekExecution}%</Text>
            </View>
            <View style={styles.executionItem}>
              <Text style={styles.executionSubLabel}>Last Week</Text>
              <Text style={[styles.executionValue, { color: COLORS.text.muted }]}>
                {lastWeekExecution}%
              </Text>
            </View>
          </View>
          <Text style={styles.improvementText}>
            ↑ {improvement}% improvement
          </Text>
        </Card>

        {/* 30-Day View Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>30-DAY VIEW</Text>
          <View style={styles.dayGrid}>
            {thirtyDayData.map((executed, index) => (
              <View
                key={index}
                style={[
                  styles.dayBox,
                  { backgroundColor: executed ? COLORS.success : COLORS.surface },
                ]}
              />
            ))}
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.legendText}>80%+ execution</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.surface }]} />
              <Text style={styles.legendText}>Below 80%</Text>
            </View>
          </View>
        </Card>

        {/* Streaks Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>STREAKS</Text>
          <View style={styles.streaksRow}>
            <View>
              <Text style={styles.streakSubLabel}>Current</Text>
              <Text style={styles.streakValue}>🔥 {streak || 12} days</Text>
            </View>
            <View style={styles.streakRight}>
              <Text style={styles.streakSubLabel}>Best</Text>
              <Text style={styles.streakValue}>🏆 18 days</Text>
            </View>
          </View>
        </Card>

        {/* If-Then Rules Usage Card */}
        <Card style={styles.card}>
          <Text style={styles.cardLabel}>IF-THEN RULES USED</Text>
          <Text style={styles.rulesText}>
            This week: <Text style={styles.rulesHighlight}>4 times</Text>
          </Text>
          <Text style={styles.rulesSubText}>Most used: "5 min rule"</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: 100,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.xxl,
    marginTop: SPACING.lg,
  },
  card: {
    marginBottom: SPACING.lg,
  },
  cardLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.lg,
  },
  executionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
  },
  executionItem: {
    alignItems: 'center',
  },
  executionSubLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.xs,
  },
  executionValue: {
    color: COLORS.text.primary,
    fontSize: 32,
    fontWeight: FONT_WEIGHT.bold,
  },
  improvementText: {
    color: COLORS.success,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
  },
  dayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: SPACING.md,
  },
  dayBox: {
    width: 16,
    height: 16,
    borderRadius: 3,
  },
  legend: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
  },
  streaksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  streakRight: {
    alignItems: 'flex-end',
  },
  streakSubLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.xs,
  },
  streakValue: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },
  rulesText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    marginBottom: SPACING.xs,
  },
  rulesHighlight: {
    color: COLORS.accent.primary,
    fontWeight: FONT_WEIGHT.semibold,
  },
  rulesSubText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
});
