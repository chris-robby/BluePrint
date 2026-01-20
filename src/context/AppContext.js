import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Initial state
const initialState = {
  isFirstLaunch: true,
  onboardingComplete: false,
  user: null,
  goals: [],
  currentDay: 1,
  streak: 0,
  dailyReflections: [],
};

// Action types
const ActionTypes = {
  SET_FIRST_LAUNCH: 'SET_FIRST_LAUNCH',
  COMPLETE_ONBOARDING: 'COMPLETE_ONBOARDING',
  SET_USER: 'SET_USER',
  ADD_GOAL: 'ADD_GOAL',
  UPDATE_GOAL: 'UPDATE_GOAL',
  DELETE_GOAL: 'DELETE_GOAL',
  TOGGLE_TASK: 'TOGGLE_TASK',
  ADD_DAILY_REFLECTION: 'ADD_DAILY_REFLECTION',
  INCREMENT_DAY: 'INCREMENT_DAY',
  UPDATE_STREAK: 'UPDATE_STREAK',
  LOAD_STATE: 'LOAD_STATE',
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_FIRST_LAUNCH:
      return { ...state, isFirstLaunch: action.payload };

    case ActionTypes.COMPLETE_ONBOARDING:
      return { ...state, onboardingComplete: true, isFirstLaunch: false };

    case ActionTypes.SET_USER:
      return { ...state, user: action.payload };

    case ActionTypes.ADD_GOAL:
      return { ...state, goals: [...state.goals, action.payload] };

    case ActionTypes.UPDATE_GOAL:
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.payload.id ? { ...goal, ...action.payload } : goal
        ),
      };

    case ActionTypes.DELETE_GOAL:
      return {
        ...state,
        goals: state.goals.filter((goal) => goal.id !== action.payload),
      };

    case ActionTypes.TOGGLE_TASK:
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.payload.goalId
            ? {
                ...goal,
                tasks: goal.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? { ...task, completed: !task.completed }
                    : task
                ),
              }
            : goal
        ),
      };

    case ActionTypes.ADD_DAILY_REFLECTION:
      return {
        ...state,
        dailyReflections: [...state.dailyReflections, action.payload],
      };

    case ActionTypes.INCREMENT_DAY:
      return { ...state, currentDay: state.currentDay + 1 };

    case ActionTypes.UPDATE_STREAK:
      return { ...state, streak: action.payload };

    case ActionTypes.LOAD_STATE:
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from AsyncStorage on mount
  useEffect(() => {
    loadState();
  }, []);

  // Save state to AsyncStorage whenever it changes
  useEffect(() => {
    if (!state.isFirstLaunch || state.onboardingComplete) {
      saveState(state);
    }
  }, [state]);

  const loadState = async () => {
    try {
      const savedState = await AsyncStorage.getItem('appState');
      if (savedState) {
        dispatch({ type: ActionTypes.LOAD_STATE, payload: JSON.parse(savedState) });
      }
    } catch (error) {
      console.error('Error loading state:', error);
    }
  };

  const saveState = async (stateToSave) => {
    try {
      await AsyncStorage.setItem('appState', JSON.stringify(stateToSave));
    } catch (error) {
      console.error('Error saving state:', error);
    }
  };

  // Actions
  const actions = {
    completeOnboarding: () => {
      dispatch({ type: ActionTypes.COMPLETE_ONBOARDING });
    },

    setUser: (user) => {
      dispatch({ type: ActionTypes.SET_USER, payload: user });
    },

    addGoal: (goal) => {
      const newGoal = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        progress: 0,
        dayNumber: 1,
        ...goal,
      };
      dispatch({ type: ActionTypes.ADD_GOAL, payload: newGoal });
      return newGoal;
    },

    updateGoal: (goalUpdate) => {
      dispatch({ type: ActionTypes.UPDATE_GOAL, payload: goalUpdate });
    },

    deleteGoal: (goalId) => {
      dispatch({ type: ActionTypes.DELETE_GOAL, payload: goalId });
    },

    toggleTask: (goalId, taskId) => {
      dispatch({ type: ActionTypes.TOGGLE_TASK, payload: { goalId, taskId } });
    },

    addDailyReflection: (reflection) => {
      const newReflection = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        ...reflection,
      };
      dispatch({ type: ActionTypes.ADD_DAILY_REFLECTION, payload: newReflection });
      dispatch({ type: ActionTypes.INCREMENT_DAY });
      return newReflection;
    },

    updateStreak: (streak) => {
      dispatch({ type: ActionTypes.UPDATE_STREAK, payload: streak });
    },

    resetApp: async () => {
      try {
        await AsyncStorage.removeItem('appState');
        dispatch({ type: ActionTypes.LOAD_STATE, payload: initialState });
      } catch (error) {
        console.error('Error resetting app:', error);
      }
    },
  };

  return (
    <AppContext.Provider value={{ state, ...actions }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
