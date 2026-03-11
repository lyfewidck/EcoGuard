// src/navigation/AppNavigator.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import VideosScreen from '../screens/VideosScreen';
import QuizScreen from '../screens/QuizScreen';
import EcoTipsScreen from '../screens/EcoTipsScreen';
import TopicDetailScreen from '../screens/TopicDetailScreen';
import { COLORS, FONTS, SIZES } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabIcon({ emoji, label, focused }) {
  return (
    <View style={[tabStyles.wrap, focused && tabStyles.wrapActive]}>
      <Text style={tabStyles.emoji}>{emoji}</Text>
      <Text style={[tabStyles.label, focused && tabStyles.labelActive]}>{label}</Text>
    </View>
  );
}

const tabStyles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', gap: 2, paddingTop: 4 },
  wrapActive: {},
  emoji: { fontSize: 22 },
  label: { fontFamily: FONTS.body, fontSize: 10, color: '#aaa' },
  labelActive: { color: COLORS.primary, fontFamily: FONTS.bodyMedium },
});

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: SIZES.navHeight,
          backgroundColor: COLORS.navBg,
          borderTopColor: COLORS.navBorder,
          borderTopWidth: 1,
          elevation: 8,
          shadowColor: COLORS.primary,
          shadowOpacity: 0.06,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -2 },
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home" focused={focused} /> }}
      />
      <Tab.Screen
        name="Videos"
        component={VideosScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📹" label="Videos" focused={focused} /> }}
      />
      <Tab.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🧠" label="Quiz" focused={focused} /> }}
      />
      <Tab.Screen
        name="EcoTips"
        component={EcoTipsScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💡" label="Eco Tips" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="TopicDetail"
          component={TopicDetailScreen}
          options={{ presentation: 'card' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
