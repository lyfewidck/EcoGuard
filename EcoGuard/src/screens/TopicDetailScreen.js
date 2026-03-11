// src/screens/TopicDetailScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

export default function TopicDetailScreen({ route, navigation }) {
  const { topic } = route.params;
  const { detail } = topic;

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.accent]}
        style={styles.header}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerIcon}>{topic.icon}</Text>
        <Text style={styles.headerTitle}>{topic.title}</Text>
        <View style={[styles.badge, { backgroundColor: topic.badgeBg }]}>
          <Text style={[styles.badgeText, { color: topic.badgeColor }]}>{topic.badge}</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Intro */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Overview</Text>
          <Text style={styles.intro}>{detail.intro}</Text>
        </View>

        {/* Key Facts */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>📊 Key Facts</Text>
          {detail.facts.map((fact, i) => (
            <View key={i} style={styles.factRow}>
              <View style={styles.factBullet} />
              <Text style={styles.factText}>{fact}</Text>
            </View>
          ))}
        </View>

        {/* Impacts */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>⚠️ Impacts</Text>
          <View style={styles.pillRow}>
            {detail.impacts.map((item, i) => (
              <View key={i} style={styles.pill}>
                <Text style={styles.pillText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* What You Can Do */}
        <View style={[styles.card, styles.actionCard]}>
          <Text style={styles.cardLabel}>✅ What You Can Do</Text>
          {detail.actions.map((action, i) => (
            <View key={i} style={styles.actionRow}>
              <Text style={styles.actionCheck}>✓</Text>
              <Text style={styles.actionText}>{action}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.backHomeBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backHomeBtnText}>← Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: SIZES.padding,
    alignItems: 'flex-start',
  },
  backBtn: {
    marginBottom: 8,
    padding: 4,
  },
  backIcon: {
    fontSize: 22,
    color: COLORS.white,
    fontFamily: FONTS.heading,
  },
  headerIcon: { fontSize: 40, marginBottom: 8 },
  headerTitle: {
    fontFamily: FONTS.heading,
    fontSize: SIZES.xxxl,
    color: COLORS.white,
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: SIZES.sm,
  },
  scroll: { flex: 1 },
  content: { padding: SIZES.padding, paddingBottom: 30 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 16,
    marginBottom: 12,
    ...SHADOWS.sm,
  },
  actionCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primaryLight,
  },
  cardLabel: {
    fontFamily: FONTS.subheading,
    fontSize: SIZES.base,
    color: COLORS.primary,
    marginBottom: 10,
  },
  intro: {
    fontFamily: FONTS.body,
    fontSize: SIZES.base,
    color: COLORS.text,
    lineHeight: 22,
  },
  factRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  factBullet: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: COLORS.primaryLight,
    marginTop: 7,
    flexShrink: 0,
  },
  factText: {
    fontFamily: FONTS.body,
    fontSize: SIZES.base,
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: SIZES.sm,
    color: COLORS.text,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  actionCheck: {
    fontSize: 16,
    color: COLORS.primaryLight,
    fontWeight: 'bold',
    marginTop: 1,
  },
  actionText: {
    fontFamily: FONTS.body,
    fontSize: SIZES.base,
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  backHomeBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  backHomeBtnText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: SIZES.base,
    color: COLORS.primary,
  },
});
