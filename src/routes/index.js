import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import ContactScreen from '../screens/ContactScreen';
import { colors } from '../styles/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Cursos:  { focused: 'book',    outline: 'book-outline' },
  Escola:  { focused: 'school',  outline: 'school-outline' },
  Contato: { focused: 'mail',    outline: 'mail-outline' },
};

export default function Routes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 6,
        },
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: 'rgba(255,255,255,0.55)',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginBottom: 2 },
        tabBarIcon: ({ focused, color, size }) => {
          const cfg = TAB_ICONS[route.name];
          const name = focused ? cfg.focused : cfg.outline;
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Cursos"  component={HomeScreen} />
      <Tab.Screen name="Escola"  component={AboutScreen} />
      <Tab.Screen name="Contato" component={ContactScreen} />
    </Tab.Navigator>
  );
}
