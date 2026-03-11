// src/services/storageService.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HIGH_SCORE: '@ecoguard_high_score',
  TOPICS_READ: '@ecoguard_topics_read',
  QUIZ_HISTORY: '@ecoguard_quiz_history',
};

export const storageService = {
  async getHighScore() {
    try {
      const val = await AsyncStorage.getItem(KEYS.HIGH_SCORE);
      return val !== null ? parseInt(val, 10) : 0;
    } catch {
      return 0;
    }
  },

  async setHighScore(score) {
    try {
      await AsyncStorage.setItem(KEYS.HIGH_SCORE, String(score));
    } catch (e) {
      console.error('Failed to save high score', e);
    }
  },

  async getTopicsRead() {
    try {
      const val = await AsyncStorage.getItem(KEYS.TOPICS_READ);
      return val !== null ? JSON.parse(val) : [];
    } catch {
      return [];
    }
  },

  async markTopicRead(topicId) {
    try {
      const current = await storageService.getTopicsRead();
      if (!current.includes(topicId)) {
        const updated = [...current, topicId];
        await AsyncStorage.setItem(KEYS.TOPICS_READ, JSON.stringify(updated));
        return updated;
      }
      return current;
    } catch (e) {
      console.error('Failed to mark topic read', e);
      return [];
    }
  },

  async getQuizHistory() {
    try {
      const val = await AsyncStorage.getItem(KEYS.QUIZ_HISTORY);
      return val !== null ? JSON.parse(val) : [];
    } catch {
      return [];
    }
  },

  async addQuizResult(score, total) {
    try {
      const history = await storageService.getQuizHistory();
      const entry = { score, total, date: new Date().toISOString() };
      const updated = [entry, ...history].slice(0, 10); // keep last 10
      await AsyncStorage.setItem(KEYS.QUIZ_HISTORY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save quiz result', e);
    }
  },

  async clearAll() {
    try {
      await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch (e) {
      console.error('Failed to clear storage', e);
    }
  },
};
