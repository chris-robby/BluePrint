import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';

// Import onboarding screens
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import FrameworkScreen from '../screens/onboarding/FrameworkScreen';
import PromiseScreen from '../screens/onboarding/PromiseScreen';
import CommitmentScreen from '../screens/onboarding/CommitmentScreen';
import GoalInputScreen from '../screens/onboarding/GoalInputScreen';
import GoalRefineScreen from '../screens/onboarding/GoalRefineScreen';
import GoalPreviewScreen from '../screens/onboarding/GoalPreviewScreen';
import ProcessTasksScreen from '../screens/onboarding/ProcessTasksScreen';
import IfThenRulesScreen from '../screens/onboarding/IfThenRulesScreen';
import CompleteScreen from '../screens/onboarding/CompleteScreen';

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.background.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Framework" component={FrameworkScreen} />
      <Stack.Screen name="Promise" component={PromiseScreen} />
      <Stack.Screen name="Commitment" component={CommitmentScreen} />
      <Stack.Screen name="GoalInput" component={GoalInputScreen} />
      <Stack.Screen name="GoalRefine" component={GoalRefineScreen} />
      <Stack.Screen name="GoalPreview" component={GoalPreviewScreen} />
      <Stack.Screen name="ProcessTasks" component={ProcessTasksScreen} />
      <Stack.Screen name="IfThenRules" component={IfThenRulesScreen} />
      <Stack.Screen name="Complete" component={CompleteScreen} />
    </Stack.Navigator>
  );
}
