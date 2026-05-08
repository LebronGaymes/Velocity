import React from 'react';
import { View, Text, StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AppProvider, useApp, COLORS } from './src/context/AppContext';
import { ToastContainer } from './src/components/UI';
import Dashboard from './src/screens/Dashboard';
import WorkoutPlanner from './src/screens/WorkoutPlanner';
import WeightTracker from './src/screens/WeightTracker';
import CalorieTracker from './src/screens/CalorieTracker';

const Tab = createBottomTabNavigator();

function AppHeader({ title }) {
  const { levelInfo, state } = useApp();
  return (
    <View style={{
      backgroundColor: COLORS.bgDeep,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <View>
        <Text style={{ fontSize: 11, color: COLORS.textMuted, fontWeight: '700', letterSpacing: 2 }}>FITQUEST</Text>
        <Text style={{ fontSize: 20, color: COLORS.textPrimary, fontWeight: '900' }}>{title}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <View style={{
          flexDirection: 'row', alignItems: 'center', gap: 6,
          backgroundColor: 'rgba(0,180,255,0.1)',
          borderWidth: 1, borderColor: 'rgba(0,180,255,0.3)',
          borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5,
        }}>
          <Text style={{ color: COLORS.blue, fontSize: 12, fontWeight: '800' }}>LVL {levelInfo.level}</Text>
          <Text style={{ color: COLORS.textMuted, fontSize: 11 }}>{levelInfo.title}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 }}>
          <Text style={{ fontSize: 14 }}>{state.currentStreak >= 7 ? '🔥' : state.currentStreak >= 3 ? '⚡' : '✨'}</Text>
          <Text style={{ color: COLORS.amber, fontWeight: '800', fontSize: 13 }}>{state.currentStreak} streak</Text>
        </View>
      </View>
    </View>
  );
}

function AppTabs() {
  const { toasts } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgDeep }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color }) => {
            const icons = {
              Dashboard: focused ? 'home' : 'home-outline',
              Workout: focused ? 'barbell' : 'barbell-outline',
              Gewicht: focused ? 'scale' : 'scale-outline',
              Calorieën: focused ? 'flame' : 'flame-outline',
            };
            return <Ionicons name={icons[route.name]} size={22} color={color} />;
          },
          tabBarActiveTintColor: COLORS.green,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarStyle: {
            backgroundColor: COLORS.bgCard,
            borderTopColor: COLORS.border,
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 85 : 65,
            paddingBottom: Platform.OS === 'ios' ? 24 : 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
          header: ({ route }) => (
            <SafeAreaView edges={['top']} style={{ backgroundColor: COLORS.bgDeep }}>
              <AppHeader title={route.name} />
            </SafeAreaView>
          ),
        })}
      >
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Workout" component={WorkoutPlanner} />
        <Tab.Screen name="Gewicht" component={WeightTracker} />
        <Tab.Screen name="Calorieën" component={CalorieTracker} />
      </Tab.Navigator>
      <ToastContainer toasts={toasts} />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bgDeep} />
        <NavigationContainer
          theme={{
            dark: true,
            colors: {
              primary: COLORS.green,
              background: COLORS.bgDeep,
              card: COLORS.bgCard,
              text: COLORS.textPrimary,
              border: COLORS.border,
              notification: COLORS.green,
            },
          }}
        >
          <AppTabs />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
