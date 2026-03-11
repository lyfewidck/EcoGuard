// src/components/GradientHeader.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SIZES } from '../constants/theme';

export default function GradientHeader({ greeting, title, subtitle, icon = '🌿', children }) {
  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.header}
    >
      {greeting ? <Text style={styles.greeting}>{greeting}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
      <Text style={styles.bgIcon}>{icon}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
    paddingBottom: 18,
    position: 'relative',
    overflow: 'hidden',
  },
  greeting: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 2,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: SIZES.xxl,
    color: COLORS.white,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  bgIcon: {
    position: 'absolute',
    right: 12,
    top: 8,
    fontSize: 52,
    opacity: 0.15,
  },
});
