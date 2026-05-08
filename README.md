# FitQuest 💪 — Fitness Tracker App

Een gamified fitness tracking app gebouwd met React Native + Expo.

## 🚀 Installatie & Opstarten

### Stap 1: Installeer Node.js
Download via https://nodejs.org (versie 18 of hoger)

### Stap 2: Installeer Expo CLI
```bash
npm install -g expo-cli
```

### Stap 3: Installeer dependencies
```bash
cd FitQuest
npm install
```

### Stap 4: Start de app
```bash
npx expo start
```

Dan scan je de QR-code met de **Expo Go** app op je telefoon:
- iOS: download "Expo Go" uit de App Store
- Android: download "Expo Go" uit de Play Store

## 📱 Features
- ✅ Dashboard met streak, XP en weekoverzicht
- ✅ Workout Planner per dag
- ✅ Gewicht Tracker met grafiek
- ✅ Calorieën Tracker met barchart
- ✅ Creatine toggle
- ✅ Level systeem (LVL 1–10)
- ✅ XP beloningen
- ✅ Alles opgeslagen op je telefoon (AsyncStorage)

## 🎮 Hoe werkt het puntensysteem?
| Actie | XP |
|---|---|
| Workout markeren | +10 XP |
| Creatine gelogd | +5 XP |
| Gewicht gelogd | +5 XP |
| Perfecte dag (alles gedaan) | +50 XP |
| Streak bonus (per dag) | +10 XP extra |

## 📁 Project structuur
```
FitQuest/
├── App.js                    # Navigatie & root
├── src/
│   ├── context/
│   │   └── AppContext.js     # State management + AsyncStorage
│   ├── components/
│   │   └── UI.js             # Herbruikbare UI componenten
│   └── screens/
│       ├── Dashboard.js      # Hoofdscherm
│       ├── WorkoutPlanner.js # Workout planning
│       ├── WeightTracker.js  # Gewicht bijhouden
│       └── CalorieTracker.js # Calorieën bijhouden
```
