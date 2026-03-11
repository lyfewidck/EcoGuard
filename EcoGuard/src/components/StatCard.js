// src/components/StatCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

export default function StatCard({ icon, value, label }) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 4,
    ...SHADOWS.sm,
  },
  icon: { fontSize: 28 },
  value: {
    fontFamily: FONTS.heading,
    fontSize: SIZES.xxl,
    color: COLORS.primary,
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
