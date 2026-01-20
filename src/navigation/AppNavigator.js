import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { COLORS } from '../constants/theme';

// Import navigators and screens
import TabNavigator from './TabNavigator';
import OnboardingNavigator from './OnboardingNavigator';
import GoalDetailScreen from '../screens/main/GoalDetailScreen';
import GoalCreationScreen from '../screens/main/GoalCreationScreen';
import DailyReflectionScreen from '../screens/main/DailyReflectionScreen';
import WeeklyReviewScreen from '../screens/main/WeeklyReviewScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { state } = useApp();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.background.primary },
        animation: 'slide_from_right',
      }}
    >
      {!state.onboardingComplete ? (
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      ) : (
        <>
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen
            name="GoalDetail"
            component={GoalDetailScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen
            name="GoalCreation"
            component={GoalCreationScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen
            name="DailyReflection"
            component={DailyReflectionScreen}
            options={{
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="WeeklyReview"
            component={WeeklyReviewScreen}
            options={{ animation: 'slide_from_right' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
