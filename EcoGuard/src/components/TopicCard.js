// src/components/TopicCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

export default function TopicCard({ topic, onPress, isRead }) {
  return (
    <TouchableOpacity
      style={[styles.card, isRead && styles.cardRead]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>{topic.icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>{topic.description}</Text>
        <View style={[styles.badge, { backgroundColor: topic.badgeBg }]}>
          <Text style={[styles.badgeText, { color: topic.badgeColor }]}>{topic.badge}</Text>
        </View>
      </View>
      {isRead && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...SHADOWS.sm,
  },
  cardRead: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primaryLight,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 24 },
  content: { flex: 1 },
  title: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: SIZES.base,
    color: COLORS.text,
    marginBottom: 3,
  },
  desc: {
    fontFamily: FONTS.body,
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    marginBottom: 6,
    lineHeight: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 10,
  },
  checkmark: {
    fontSize: 16,
    color: COLORS.primaryLight,
    fontWeight: 'bold',
  },
});
