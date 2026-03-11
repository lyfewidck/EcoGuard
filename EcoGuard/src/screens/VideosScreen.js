// src/screens/VideosScreen.js
import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import GradientHeader from '../components/GradientHeader';
import VideoCard from '../components/VideoCard';
import { COLORS, SIZES } from '../constants/theme';

const VIDEOS = [
  {
    id: 'v1',
    title: 'Climate Change Explained',
    description: 'An overview of how human activity is warming the planet and what we can do to slow it down.',
    icon: '🌡️',
    thumbnailColor: '#1B5E20',
    durationSecs: 225, // 3:45
  },
  {
    id: 'v2',
    title: 'Ocean Plastic Crisis',
    description: 'Exploring the devastating impact of plastic pollution on marine ecosystems and wildlife.',
    icon: '🌊',
    thumbnailColor: '#0D47A1',
    durationSecs: 252, // 4:12
  },
  {
    id: 'v3',
    title: 'Renewable Energy Future',
    description: 'How solar, wind and other clean energy sources can power a sustainable future for all.',
    icon: '⚡',
    thumbnailColor: '#E65100',
    durationSecs: 318, // 5:18
  },
];

export default function VideosScreen() {
  return (
    <View style={styles.container}>
      <GradientHeader
        title="📹  Video Library"
        subtitle="Watch and learn about sustainability"
        icon="🎬"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {VIDEOS.map(video => (
          <VideoCard key={video.id} video={video} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  content: { padding: SIZES.padding, paddingBottom: 30 },
});
