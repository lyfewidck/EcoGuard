# EcoGuard 🌿
### BTEC IT Unit 7 — Mobile Apps Development
**Blue Lakes International School | Cyubahiro Kevin**

---

## Overview

EcoGuard is a sustainability charity mobile app built with **React Native + Expo**. It includes:

- 🏠 **Home Screen** — Key issues overview with stats (Best Score, Topics Explored)
- 📹 **Video Library** — 3 sustainability videos with play/pause/stop + progress bar
- 🧠 **Eco Quiz** — 10 multiple-choice questions with sound feedback + score tracking
- 💡 **Eco Tips** — 10 practical tips across 5 categories with impact badges
- 🌿 **Topic Detail Pages** — Deep-dive into each sustainability issue

---

## Project Structure

```
ecoguard/
├── App.js                          # Root entry point, font loading
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
├── babel.config.js                 # Babel config
└── src/
    ├── components/
    │   ├── GradientHeader.js       # Reusable green gradient header
    │   ├── TopicCard.js            # Sustainability topic card
    │   ├── StatCard.js             # Home screen stat boxes
    │   ├── Toast.js                # Animated toast notification
    │   └── VideoCard.js            # Video player card component
    ├── screens/
    │   ├── SplashScreen.js         # Animated launch/intro screen
    │   ├── HomeScreen.js           # Main hub with topics & stats
    │   ├── TopicDetailScreen.js    # Topic deep-dive (facts, impacts, actions)
    │   ├── VideosScreen.js         # Video library
    │   ├── QuizScreen.js           # Full quiz: start → questions → results
    │   └── EcoTipsScreen.js        # Filterable eco tips list
    ├── navigation/
    │   └── AppNavigator.js         # Stack + Bottom Tabs navigation
    ├── services/
    │   ├── storageService.js       # AsyncStorage: high score, topics read
    │   └── soundService.js         # Sound effects (correct, wrong, applause)
    ├── utils/
    │   └── helpers.js              # Greeting, score messages, formatters
    ├── constants/
    │   ├── theme.js                # Colors, fonts, sizes, shadows
    │   └── data.js                 # Topics, quiz questions, eco tips data
    └── assets/                     # Icons, images, fonts
```

---

## Setup & Running

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your phone (iOS/Android) OR an emulator

### Install

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npx expo start

# 3. Scan QR code with Expo Go on your phone
#    OR press 'a' for Android emulator / 'i' for iOS simulator
```

### Build for Android APK

```bash
npx expo build:android
# OR with EAS Build:
npx eas build --platform android
```

---

## Features Implemented

| Requirement | Status | Implementation |
|---|---|---|
| Sustainability info | ✅ | 5 topic pages with facts, impacts & actions |
| Video content | ✅ | 3 videos with play/pause/stop + seek bar |
| 10-question quiz | ✅ | QuizScreen with A/B/C/D options |
| Score tracking | ✅ | AsyncStorage persists high score |
| Sound feedback | ✅ | soundService (correct chime, wrong buzz, applause) |
| Suitable graphics | ✅ | Green Material Design, emoji icons, cards |
| Multiple devices | ✅ | Responsive layout, 360px–tablet tested |
| Easy navigation | ✅ | Fixed bottom nav bar, 4 tabs |
| Eco tips | ✅ | 10 tips, 5 categories, impact badges |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native 0.76 | Core framework |
| Expo ~52 | Build tooling, fonts, AV |
| React Navigation v6 | Stack + Bottom Tabs navigation |
| AsyncStorage | Persistent score & progress storage |
| expo-linear-gradient | Header gradients |
| expo-av | Sound playback |
| @expo-google-fonts | Nunito + Poppins fonts |

---

## Colour Scheme

| Token | Hex | Use |
|---|---|---|
| Primary | `#2E7D32` | Main brand colour |
| Primary Light | `#4CAF50` | Accents, correct answers |
| Accent | `#388E3C` | Gradient end |
| Background | `#F1F8E9` | Screen backgrounds |
| Danger | `#D32F2F` | Wrong answers |

---

*EcoGuard v1.1 — Developed as part of BTEC Level 3 IT Unit 7: Mobile Apps Development*
