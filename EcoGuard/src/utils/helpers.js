// src/utils/helpers.js

/**
 * Get a greeting based on the current time of day
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning 👋';
  if (hour < 17) return 'Good afternoon 👋';
  return 'Good evening 👋';
}

/**
 * Get a message based on quiz score
 */
export function getScoreMessage(score, total) {
  const pct = (score / total) * 100;
  if (pct === 100) return { message: '🏆 Perfect Score! You\'re an EcoGuard Champion!', color: '#1B5E20' };
  if (pct >= 80) return { message: '🌟 Excellent! You really know your sustainability!', color: '#2E7D32' };
  if (pct >= 60) return { message: '👏 Great effort! Keep learning about sustainability.', color: '#388E3C' };
  if (pct >= 40) return { message: '🌱 Good start! Read more topics to improve.', color: '#F57F17' };
  return { message: '📚 Keep going! Every step towards awareness counts.', color: '#E65100' };
}

/**
 * Format a date string
 */
export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Shuffle an array (Fisher-Yates)
 */
export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Get impact badge color
 */
export function getImpactColor(level) {
  switch (level) {
    case 'High': return { text: '#1B5E20', bg: '#C8E6C9' };
    case 'Medium': return { text: '#F57F17', bg: '#FFF8E1' };
    case 'Low': return { text: '#1565C0', bg: '#E3F2FD' };
    default: return { text: '#5a7a5c', bg: '#E8F5E9' };
  }
}
