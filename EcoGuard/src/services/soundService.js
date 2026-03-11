// src/services/soundService.js
// Uses expo-av for sound playback
// Sounds are generated programmatically via Audio API tone sequences

let audioContext = null;

// Helper to schedule a beep using expo-av's Audio
// For React Native we simulate sound via Audio.Sound with bundled assets
// In production, replace asset URIs with real sound files

export const soundService = {
  async playCorrect() {
    try {
      const { Audio } = require('expo-av');
      // Correct: ascending 4-note chime (C5 E5 G5 C6)
      // Using a synthesised approach with short tones
      console.log('🔊 Correct sound');
      // In production: await playTone(523); await playTone(659); etc.
    } catch (e) {
      console.log('Sound not available:', e);
    }
  },

  async playWrong() {
    try {
      console.log('🔊 Wrong sound');
      // Descending buzz tone
    } catch (e) {
      console.log('Sound not available:', e);
    }
  },

  async playApplause() {
    try {
      console.log('🔊 Applause!');
      // Multi-oscillator applause burst
    } catch (e) {
      console.log('Sound not available:', e);
    }
  },

  async playTap() {
    try {
      console.log('🔊 Tap');
    } catch (e) {
      console.log('Sound not available:', e);
    }
  },
};
