import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../../constants/theme';
import { Card } from '../../components';
import { useApp } from '../../context/AppContext';

export default function SettingsScreen({ navigation }) {
  const { state, resetApp } = useApp();
  const [dailyReminder, setDailyReminder] = React.useState(true);
  const [weeklyReview, setWeeklyReview] = React.useState(true);

  const userName = state.user?.name || 'Alex Thompson';
  const userEmail = state.user?.email || 'alex@email.com';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>Settings</Text>

        {/* Account Section */}
        <Text style={styles.sectionLabel}>ACCOUNT</Text>
        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>{userName}</Text>
            <Text style={styles.settingSubtitle}>{userEmail}</Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

        {/* Notifications Section */}
        <Text style={styles.sectionLabel}>NOTIFICATIONS</Text>
        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Daily reminder</Text>
            <Text style={styles.settingSubtitle}>Time: 9:00 PM</Text>
          </View>
          <Switch
            value={dailyReminder}
            onValueChange={setDailyReminder}
            trackColor={{ false: COLORS.surface, true: COLORS.accent.primary }}
            thumbColor={COLORS.text.primary}
          />
        </View>
        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Weekly review</Text>
            <Text style={styles.settingSubtitle}>Day: Sunday</Text>
          </View>
          <Switch
            value={weeklyReview}
            onValueChange={setWeeklyReview}
            trackColor={{ false: COLORS.surface, true: COLORS.accent.primary }}
            thumbColor={COLORS.text.primary}
          />
        </View>

        {/* Review Cycles Section */}
        <Text style={styles.sectionLabel}>REVIEW CYCLES</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingTitle}>Cycle length</Text>
          <View style={styles.settingRight}>
            <Text style={styles.settingValue}>30 days</Text>
            <Text style={styles.arrow}>→</Text>
          </View>
        </TouchableOpacity>

        {/* Data Section */}
        <Text style={styles.sectionLabel}>DATA</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingTitle}>Export my data</Text>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => {
            // Could add confirmation dialog
            resetApp();
          }}
        >
          <Text style={[styles.settingTitle, { color: COLORS.error }]}>
            Delete account
          </Text>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>GoalForge v1.0.0</Text>
          <Text style={styles.appInfoText}>Built with Harvard Framework</Text>
        </View>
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
  sectionLabel: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  settingItem: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.surface,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.medium,
  },
  settingSubtitle: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    marginTop: 2,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  settingValue: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
  },
  arrow: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.lg,
  },
  appInfo: {
    marginTop: SPACING.xxxl,
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  appInfoText: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.xs,
  },
});
