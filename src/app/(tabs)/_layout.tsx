import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { colors as c } from '../../constants/colors';

import {
    useAppSelector,
} from '../../store/store';

export default function TabsLayout() {
  const { favorites, comparison } =
    useAppSelector(
      state => state.scout
    );

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: c.background,
        },

        headerTintColor: c.text,

        headerShadowVisible: false,

        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 22,
        },

        tabBarStyle: {
          backgroundColor: c.card,
          borderTopColor: c.border,
        },

        tabBarActiveTintColor: c.primary,

        tabBarInactiveTintColor: c.muted,

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Football Scout',

          tabBarLabel: 'Футболісти',

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="people-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="compare"
        options={{
          title: 'Порівняння',

          tabBarBadge:
            comparison.length || undefined,

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="stats-chart-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Обране',

          tabBarBadge:
            favorites.length || undefined,

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="heart-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}