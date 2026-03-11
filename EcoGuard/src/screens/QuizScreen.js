// src/screens/QuizScreen.js
import React, { useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from '../components/Toast';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { QUIZ_QUESTIONS } from '../constants/data';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { getScoreMessage } from '../utils/helpers';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({ navigation }) {
  const [phase, setPhase] = useState('start'); // start | quiz | results
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [feedbackAnim] = useState(new Animated.Value(1));

  useFocusEffect(
    useCallback(() => {
      loadHighScore();
    }, [])
  );

  async function loadHighScore() {
    const hs = await storageService.getHighScore();
    setHighScore(hs);
  }

  function startQuiz() {
    setPhase('quiz');
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setIsNewHighScore(false);
  }

  async function handleAnswer(optionIndex) {
    if (answered) return;
    setSelected(optionIndex);
    setAnswered(true);

    const question = QUIZ_QUESTIONS[currentQ];
    const isCorrect = optionIndex === question.correct;

    // Animate feedback
    Animated.sequence([
      Animated.timing(feedbackAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(feedbackAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();

    if (isCorrect) {
      setScore(prev => prev + 1);
      soundService.playCorrect();
    } else {
      soundService.playWrong();
    }
  }

  async function handleNext() {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      // End of quiz
      const finalScore = score + (selected === QUIZ_QUESTIONS[currentQ].correct ? 0 : 0);
      // Score already updated in handleAnswer
      const currentFinalScore = answered && selected === QUIZ_QUESTIONS[currentQ].correct ? score : score;

      await storageService.addQuizResult(score, QUIZ_QUESTIONS.length);
      const prevHigh = await storageService.getHighScore();

      if (score > prevHigh) {
        await storageService.setHighScore(score);
        setHighScore(score);
        setIsNewHighScore(true);
        soundService.playApplause();
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
      }

      setPhase('results');
    }
  }

  function getOptionStyle(index) {
    if (!answered) return styles.optionDefault;
    const question = QUIZ_QUESTIONS[currentQ];
    if (index === question.correct) return styles.optionCorrect;
    if (index === selected && index !== question.correct) return styles.optionWrong;
    return styles.optionDefault;
  }

  function getOptionTextStyle(index) {
    if (!answered) return styles.optionText;
    const question = QUIZ_QUESTIONS[currentQ];
    if (index === question.correct) return [styles.optionText, { color: COLORS.primary }];
    if (index === selected && index !== question.correct) return [styles.optionText, { color: COLORS.danger }];
    return styles.optionText;
  }

  // ---- START SCREEN ----
  if (phase === 'start') {
    return (
      <View style={styles.container}>
        <LinearGradient colors={[COLORS.primary, COLORS.accent]} style={styles.header}>
          <Text style={styles.headerEmoji}>🧠</Text>
          <Text style={styles.headerTitle}>Eco Quiz</Text>
          <Text style={styles.headerSub}>10 questions · Test your knowledge</Text>
          <Text style={styles.bgIcon}>🌿</Text>
        </LinearGradient>

        <ScrollView contentContainerStyle={styles.startContent}>
          <Text style={styles.quizBigIcon}>🌿</Text>
          <Text style={styles.quizTitle}>Sustainability Quiz</Text>
          <Text style={styles.quizDesc}>
            Answer 10 multiple-choice questions about global sustainability issues. A sound plays for correct answers!
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>10</Text>
              <Text style={styles.statLabel}>Questions</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{highScore}</Text>
              <Text style={styles.statLabel}>Best Score</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.startBtn} onPress={startQuiz} activeOpacity={0.85}>
            <Text style={styles.startBtnText}>Start Quiz 🚀</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // ---- RESULTS SCREEN ----
  if (phase === 'results') {
    const { message, color } = getScoreMessage(score, QUIZ_QUESTIONS.length);
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);

    return (
      <View style={styles.container}>
        <Toast visible={toastVisible} message={`🏆 New High Score: ${score}/10!`} />
        <LinearGradient colors={[COLORS.primary, COLORS.accent]} style={styles.header}>
          <Text style={styles.headerTitle}>Quiz Results</Text>
          <Text style={styles.bgIcon}>🌿</Text>
        </LinearGradient>
        <ScrollView contentContainerStyle={styles.startContent}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNum}>{score}</Text>
            <Text style={styles.scoreTotal}>/ {QUIZ_QUESTIONS.length}</Text>
          </View>
          <Text style={styles.scorePct}>{pct}%</Text>
          <Text style={[styles.scoreMsg, { color }]}>{message}</Text>

          {isNewHighScore && (
            <View style={styles.newHighBadge}>
              <Text style={styles.newHighText}>🏆 New Personal Best!</Text>
            </View>
          )}

          <TouchableOpacity style={styles.startBtn} onPress={startQuiz} activeOpacity={0.85}>
            <Text style={styles.startBtnText}>Try Again 🔄</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.homeBtn} onPress={() => { setPhase('start'); navigation.navigate('Home'); }}>
            <Text style={styles.homeBtnText}>Go to Home →</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // ---- QUIZ SCREEN ----
  const question = QUIZ_QUESTIONS[currentQ];
  const progress = ((currentQ + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <View style={styles.container}>
      <LinearGradient colors={[COLORS.primary, COLORS.accent]} style={styles.header}>
        <Text style={styles.headerTitle}>🧠  Eco Quiz</Text>
        <Text style={styles.bgIcon}>🌿</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.quizContent} showsVerticalScrollIndicator={false}>
        {/* Progress */}
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Question {currentQ + 1} of {QUIZ_QUESTIONS.length}</Text>
          <Text style={styles.scoreLabel}>Score: {score}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        {/* Question */}
        <Animated.View style={[styles.questionCard, { transform: [{ scale: feedbackAnim }] }]}>
          <Text style={styles.questionText}>{question.question}</Text>
        </Animated.View>

        {/* Options */}
        {question.options.map((option, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.optionBtn, getOptionStyle(i)]}
            onPress={() => handleAnswer(i)}
            activeOpacity={answered ? 1 : 0.75}
            disabled={answered}
          >
            <View style={styles.optionLabel}>
              <Text style={styles.optionLabelText}>{OPTION_LABELS[i]}</Text>
            </View>
            <Text style={getOptionTextStyle(i)}>{option}</Text>
          </TouchableOpacity>
        ))}

        {/* Explanation */}
        {answered && (
          <View style={[styles.explanationBox, selected === question.correct ? styles.explanationCorrect : styles.explanationWrong]}>
            <Text style={styles.explanationIcon}>{selected === question.correct ? '✅' : '❌'}</Text>
            <Text style={styles.explanationText}>{question.explanation}</Text>
          </View>
        )}

        {/* Next Button */}
        {answered && (
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
            <Text style={styles.nextBtnText}>
              {currentQ < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'See Results 🏁'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 50, paddingBottom: 18, paddingHorizontal: SIZES.padding,
    position: 'relative', overflow: 'hidden',
  },
  headerEmoji: { fontSize: 32, marginBottom: 4 },
  headerTitle: {
    fontFamily: FONTS.heading, fontSize: SIZES.xxl,
    color: COLORS.white, letterSpacing: -0.3,
  },
  headerSub: {
    fontFamily: FONTS.body, fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.8)', marginTop: 2,
  },
  bgIcon: {
    position: 'absolute', right: 12, top: 10,
    fontSize: 52, opacity: 0.15,
  },

  // Start / Results
  startContent: { padding: SIZES.padding, alignItems: 'center', paddingBottom: 30 },
  quizBigIcon: { fontSize: 64, marginBottom: 12, marginTop: 8 },
  quizTitle: {
    fontFamily: FONTS.heading, fontSize: SIZES.xxxl,
    color: COLORS.text, marginBottom: 10, textAlign: 'center',
  },
  quizDesc: {
    fontFamily: FONTS.body, fontSize: SIZES.base,
    color: COLORS.textMuted, textAlign: 'center',
    lineHeight: 22, marginBottom: 24, paddingHorizontal: 10,
  },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 28 },
  statBox: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    paddingVertical: 14, paddingHorizontal: 28, alignItems: 'center',
    ...SHADOWS.sm,
  },
  statValue: { fontFamily: FONTS.heading, fontSize: SIZES.xxl, color: COLORS.primary },
  statLabel: { fontFamily: FONTS.body, fontSize: SIZES.sm, color: COLORS.textMuted },
  startBtn: {
    backgroundColor: COLORS.primary, borderRadius: SIZES.radius,
    paddingVertical: 14, paddingHorizontal: 40, width: '100%',
    alignItems: 'center', marginBottom: 12,
    ...SHADOWS.md,
  },
  startBtnText: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.md, color: COLORS.white },
  homeBtn: { paddingVertical: 10 },
  homeBtnText: { fontFamily: FONTS.bodyMedium, fontSize: SIZES.base, color: COLORS.primary },

  // Score circle
  scoreCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    marginBottom: 8, marginTop: 8,
    ...SHADOWS.lg,
    flexDirection: 'row', alignItems: 'baseline', gap: 2,
  },
  scoreNum: { fontFamily: FONTS.heading, fontSize: 44, color: COLORS.white },
  scoreTotal: { fontFamily: FONTS.body, fontSize: SIZES.md, color: 'rgba(255,255,255,0.7)' },
  scorePct: { fontFamily: FONTS.subheading, fontSize: SIZES.xxl, color: COLORS.primary, marginBottom: 8 },
  scoreMsg: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.base, textAlign: 'center', marginBottom: 16, paddingHorizontal: 20 },
  newHighBadge: {
    backgroundColor: '#FFF9C4', borderRadius: SIZES.radius,
    paddingVertical: 8, paddingHorizontal: 16, marginBottom: 16,
    borderWidth: 1, borderColor: '#F9A825',
  },
  newHighText: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.base, color: '#E65100' },

  // Quiz question
  quizContent: { padding: SIZES.padding, paddingBottom: 30 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontFamily: FONTS.body, fontSize: SIZES.sm, color: COLORS.textMuted },
  scoreLabel: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.sm, color: COLORS.primary },
  progressTrack: {
    height: 6, backgroundColor: COLORS.divider, borderRadius: 3,
    overflow: 'hidden', marginBottom: 16,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.primaryLight, borderRadius: 3 },
  questionCard: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    padding: 18, marginBottom: 14, ...SHADOWS.sm,
  },
  questionText: {
    fontFamily: FONTS.bodySemiBold, fontSize: SIZES.md,
    color: COLORS.text, lineHeight: 24,
  },
  optionBtn: {
    borderRadius: SIZES.radius, padding: 14, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1.5,
  },
  optionDefault: {
    backgroundColor: COLORS.card, borderColor: COLORS.border,
  },
  optionCorrect: {
    backgroundColor: COLORS.successLight, borderColor: COLORS.primaryLight,
  },
  optionWrong: {
    backgroundColor: COLORS.dangerLight, borderColor: COLORS.danger,
  },
  optionLabel: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center',
  },
  optionLabelText: { fontFamily: FONTS.subheading, fontSize: SIZES.sm, color: COLORS.primary },
  optionText: { fontFamily: FONTS.bodyMedium, fontSize: SIZES.base, color: COLORS.text, flex: 1 },

  explanationBox: {
    borderRadius: SIZES.radius, padding: 14, marginBottom: 14,
    flexDirection: 'row', gap: 10, alignItems: 'flex-start',
  },
  explanationCorrect: { backgroundColor: COLORS.successLight },
  explanationWrong: { backgroundColor: COLORS.dangerLight },
  explanationIcon: { fontSize: 18, marginTop: 1 },
  explanationText: { fontFamily: FONTS.body, fontSize: 13, color: COLORS.text, flex: 1, lineHeight: 20 },

  nextBtn: {
    backgroundColor: COLORS.primary, borderRadius: SIZES.radius,
    paddingVertical: 14, alignItems: 'center', ...SHADOWS.sm,
  },
  nextBtnText: { fontFamily: FONTS.bodySemiBold, fontSize: SIZES.base, color: COLORS.white },
});
