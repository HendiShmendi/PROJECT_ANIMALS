import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const purple = '#9270D5';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: purple,
        tabBarInactiveTintColor: '#9B93A8',
        tabBarStyle: {
          display: 'flex',
          position: 'absolute',
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EEE5F5',
          borderTopWidth: 1,
          height: 75,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Главная',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color="#9270D5" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: 'События',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color="#9270D5" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Профиль',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color="#9270D5" size={size} />
          ),
        }}
      />
    </Tabs>
  );
}