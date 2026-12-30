# Architecture

- The Android/iOS app lives in `expo/` and is a native port of the web game in `src/routes/index.tsx`; a gameplay change is made in both. Why: the user wants the same game on both.
- Every game resource the mobile app uses (images, audio, video, fonts) is bundled from `expo/assets/` or an npm package and loaded with `require`; no remote URLs or WebView. Why: the app must run fully offline.
