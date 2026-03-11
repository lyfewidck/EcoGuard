// src/screens/SplashScreen.js
import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={['#1B5E20', '#2E7D32', '#388E3C', '#4CAF50']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Decorative circles */}
      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>🌍</Text>
        </View>
        <Text style={styles.appName}>EcoGuard</Text>
        <Text style={styles.tagline}>Your guide to sustainability —{'\n'}learn, play and make a difference</Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.replace('Main')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Get Started →</Text>
        </TouchableOpacity>

        <Text style={styles.credit}>Blue Lakes International School · BTEC IT Unit 7</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  circle1: { width: 300, height: 300, top: -80, left: -80 },
  circle2: { width: 200, height: 200, bottom: 60, right: -60 },
  circle3: { width: 150, height: 150, top: '40%', right: -40 },

  content: { alignItems: 'center', paddingHorizontal: 40 },
  iconWrap: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)',
  },
  icon: { fontSize: 52 },
  appName: {
    fontFamily: FONTS.heading,
    fontSize: 42,
    color: COLORS.white,
    letterSpacing: -1,
    marginBottom: 12,
  },
  tagline: {
    fontFamily: FONTS.body,
    fontSize: SIZES.base,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 48,
  },
  btn: {
    backgroundColor: COLORS.white,
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 48,
    marginBottom: 60,
    ...SHADOWS.lg,
  },
  btnText: {
    fontFamily: FONTS.subheading,
    fontSize: SIZES.md,
    color: COLORS.primary,
  },
  credit: {
    fontFamily: FONTS.body,
    fontSize: SIZES.xs,
    color: 'rgba(255,255,255,0.55)',
    textAlign: 'center',
  },
});
