# 🛡️ Baby Sleep Safety App

A mini mobile education app where users learn about infant sleep safety through a matching game, and track their progress via a backend API.

---

## Setup Instructions

### Backend
```bash
cd backend
npm install
node server.js
```
Runs on `http://localhost:3000`

### Frontend
```bash
cd frontend
npm install
npx expo start --clear
```
Press `w` to open in browser, or scan QR code with Expo Go app on your phone.

---

## Tech Choices

| Choice | Reason |
|---|---|
| **Expo + React Native** | Fastest way to get a cross-platform mobile app running with zero native config |
| **React Navigation (Bottom Tabs)** | Standard, clean 2-screen navigation — exactly what this scope needs |
| **useState + useEffect** | Sufficient state management for this MVP — no Redux overhead needed |
| **Express + better-sqlite3** | Simple, zero-config backend. No ORM overhead for a 3-endpoint API |
| **Single `server.js` file** | Intentional MVP decision — folder structure adds complexity with no benefit here |

---

## Tradeoffs & Simplifications

- **No TypeScript** — would add for production for type safety and better DX
- **No offline support** — would implement with AsyncStorage queue that syncs when back online
- **Single server file** — acceptable for 3 endpoints; would split into routes/controllers at scale
- **Hardcoded scenarios** — would move to a backend-driven question bank to allow content updates without app releases

---

## What I'd Improve With More Time

- Add TypeScript throughout frontend and backend
- Animations on correct match (green flash, confetti)
- Offline session queue using AsyncStorage
- More scenarios and difficulty levels
- User accounts to track individual progress over time"# Safety App" 
