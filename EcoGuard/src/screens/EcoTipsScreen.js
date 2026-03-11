// src/screens/EcoTipsScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import GradientHeader from '../components/GradientHeader';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { ECO_TIPS } from '../constants/data';
import { getImpactColor } from '../utils/helpers';

const CATEGORIES = ['All', 'Energy', 'Transport', 'Food', 'Waste', 'Water'];

export default function EcoTipsScreen() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? ECO_TIPS
    : ECO_TIPS.filter(t => t.category === activeCategory);

  return (
    <View style={styles.container}>
      <GradientHeader
        title="💡  Eco Tips"
        subtitle="Small actions, big impact"
        icon="🌱"
      />

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.filterBtn, activeCategory === cat && styles.filterBtnActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.filterText, activeCategory === cat && styles.filterTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {filtered.map(tip => {
          const impactColor = getImpactColor(tip.impactLevel);
          return (
            <View key={tip.id} style={styles.tipCard}>
              <View style={[styles.categoryBadge, { backgroundColor: tip.categoryBg }]}>
                <Text style={styles.categoryIcon}>{tip.categoryIcon}</Text>
                <Text style={[styles.categoryText, { color: tip.categoryColor }]}>{tip.category}</Text>
              </View>
              <Text style={styles.tipText}>{tip.tip}</Text>
              <View style={styles.impactRow}>
                <Text style={styles.impactLabel}>Impact: </Text>
                <Text style={styles.impactValue}>{tip.impact}</Text>
                <View style={[styles.levelBadge, { backgroundColor: impactColor.bg }]}>
                  <Text style={[styles.levelText, { color: impactColor.text }]}>{tip.impactLevel}</Text>
                </View>
              </View>
            </View>
          );
        })}

        <View style={styles.footer}>
          <Text style={styles.footerText}>💚 Every action counts</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  filterScroll: { flexShrink: 0, maxHeight: 52 },
  filterContent: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: 8,
    gap: 8,
    alignItems: 'center',
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
  filterTextActive: {
    color: COLORS.white,
  },
  scroll: { flex: 1 },
  content: { padding: SIZES.padding, paddingBottom: 30 },
  tipCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 10,
    ...SHADOWS.sm,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  categoryIcon: { fontSize: 13 },
  categoryText: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.xs },
  tipText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: SIZES.base,
    color: COLORS.text,
    marginBottom: 10,
    lineHeight: 21,
  },
  impactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  impactLabel: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
  impactValue: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: COLORS.text,
    flex: 1,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  levelText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: 10,
  },
  footer: { alignItems: 'center', paddingTop: 8 },
  footerText: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
});
