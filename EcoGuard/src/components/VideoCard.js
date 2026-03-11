// src/components/VideoCard.js
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

export default function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(intervalRef.current);
            setIsPlaying(false);
            return 100;
          }
          return p + 0.5;
        });
      }, 100);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  function handlePlayPause() {
    if (progress >= 100) {
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(prev => !prev);
    }
  }

  function handleStop() {
    setIsPlaying(false);
    setProgress(0);
  }

  const formatTime = (pct) => {
    const total = video.durationSecs;
    const current = Math.floor((pct / 100) * total);
    const m = Math.floor(current / 60);
    const s = current % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const formatDuration = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.card}>
      {/* Thumbnail */}
      <View style={[styles.thumbnail, { backgroundColor: video.thumbnailColor }]}>
        <Text style={styles.thumbnailEmoji}>{video.icon}</Text>
        {!isPlaying && (
          <TouchableOpacity style={styles.playOverlay} onPress={handlePlayPause}>
            <View style={styles.playBtn}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
          </TouchableOpacity>
        )}
        {isPlaying && (
          <View style={styles.playingBadge}>
            <View style={styles.playingDot} />
            <Text style={styles.playingText}>{video.title}</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title}>{video.title}</Text>
        <Text style={styles.desc}>{video.description}</Text>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatTime(progress)}</Text>
            <Text style={styles.timeText}>{formatDuration(video.durationSecs)}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlBtn} onPress={handlePlayPause}>
            <Text style={styles.controlIcon}>{isPlaying ? '⏸' : '▶️'}</Text>
            <Text style={styles.controlLabel}>{isPlaying ? 'Pause' : 'Play'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn} onPress={handleStop}>
            <Text style={styles.controlIcon}>⏹️</Text>
            <Text style={styles.controlLabel}>Stop</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    marginBottom: 14,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  thumbnail: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbnailEmoji: { fontSize: 56, opacity: 0.4 },
  playOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
  },
  playIcon: { fontSize: 20, marginLeft: 3 },
  playingBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  playingDot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: COLORS.primaryLight,
  },
  playingText: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: '#fff',
  },
  info: { padding: 14 },
  title: {
    fontFamily: FONTS.bodySemiBold,
    fontSize: SIZES.md,
    color: COLORS.text,
    marginBottom: 4,
  },
  desc: {
    fontFamily: FONTS.body,
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    lineHeight: 18,
    marginBottom: 12,
  },
  progressContainer: { marginBottom: 10 },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.divider,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primaryLight,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  timeText: {
    fontFamily: FONTS.body,
    fontSize: 10,
    color: COLORS.textLight,
  },
  controls: { flexDirection: 'row', gap: 10 },
  controlBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.background,
    paddingVertical: 8,
    borderRadius: SIZES.radius,
  },
  controlIcon: { fontSize: 16 },
  controlLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: SIZES.sm,
    color: COLORS.text,
  },
});
