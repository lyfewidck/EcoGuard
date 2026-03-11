// src/screens/HomeScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import GradientHeader from '../components/GradientHeader';
import TopicCard from '../components/TopicCard';
import StatCard from '../components/StatCard';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { SUSTAINABILITY_TOPICS } from '../constants/data';
import { storageService } from '../services/storageService';
import { getGreeting } from '../utils/helpers';

export default function HomeScreen({ navigation }) {
  const [highScore, setHighScore] = useState(0);
  const [topicsRead, setTopicsRead] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  async function loadStats() {
    const score = await storageService.getHighScore();
    const topics = await storageService.getTopicsRead();
    setHighScore(score);
    setTopicsRead(topics);
  }

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  async function onRefresh() {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  }

  async function handleTopicPress(topic) {
    await storageService.markTopicRead(topic.id);
    navigation.navigate('TopicDetail', { topic });
  }

  return (
    <View style={styles.container}>
      <GradientHeader
        greeting={getGreeting()}
        title="Sustainability Hub"
        subtitle="Learn, quiz yourself & make a difference"
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard icon="🏆" value={highScore} label="Best Quiz Score" />
          <StatCard icon="📚" value={topicsRead.length} label="Topics Explored" />
        </View>

        {/* Key Issues */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionDot} />
          <Text style={styles.sectionTitle}>Key Issues</Text>
        </View>

        {SUSTAINABILITY_TOPICS.map(topic => (
          <TopicCard
            key={topic.id}
            topic={topic}
            isRead={topicsRead.includes(topic.id)}
            onPress={() => handleTopicPress(topic)}
          />
        ))}

        {/* Bottom CTA */}
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => navigation.navigate('Quiz')}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaText}>🧠  Take the Sustainability Quiz</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Blue Lakes International School · BTEC IT Unit 7</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { padding: SIZES.padding, paddingBottom: 30 },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionDot: {
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primaryLight,
  },
  sectionTitle: {
    fontFamily: FONTS.subheading,
    fontSize: SIZES.lg,
    color: COLORS.text,
  },
  ctaBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  ctaText: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: SIZES.base,
    color: COLORS.white,
  },
  footer: { alignItems: 'center', paddingBottom: 8 },
  footerText: {
    fontFamily: FONTS.body,
    fontSize: SIZES.xs,
    color: COLORS.textLight,
  },
});
