import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { BOTTOM_TABS } from '@/constants/bottomTabs';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#d7263d',
        tabBarInactiveTintColor: '#8a8076',
        tabBarStyle: {
          backgroundColor: '#fffaf4',
          borderTopColor: '#e8dfd2',
        },
      }}
    >
      {BOTTOM_TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={tab.icon} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
