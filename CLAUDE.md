# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

React Native CLI app (not Expo) bootstrapped with `@react-native-community/cli`, React Native 0.86, React 19, TypeScript. Currently building a Giphy-powered infinite-scroll GIF viewer (see `tasks.md` for the active implementation plan).

## Commands

```sh
npm start              # start Metro bundler (must be running before android/ios)
npm run android        # build and run on Android emulator/device
npm run ios            # build and run on iOS simulator (macOS only)
npm test               # run Jest tests
npm test -- App.test   # run a single test file
npm run lint           # eslint .
```

Android-specific: after native dependency changes, rebuild via `npm run android` (Gradle handles the native build). iOS-specific: run `bundle install` once, then `bundle exec pod install` after native dependency changes, before `npm run ios`.

## Environment setup (Windows)

This project requires `ANDROID_HOME` (pointing at the Android SDK) and `JAVA_HOME` (must be **JDK 17**, not newer — JDK 24+ breaks the CMake/prefab native build step used by the Android Gradle Plugin with an `IllegalStateException: WARNING: A restricted method in java.lang.System has been called`). Do not point `JAVA_HOME` at Android Studio's bundled `jbr` if it resolves to JDK 21+; use a separate JDK 17 install (e.g. Temurin) instead.

## Architecture

- `index.js` registers `App` (from `App.tsx`) as the root component via `AppRegistry`, using the app name from `app.json`.
- `App.tsx` is the entry component. Currently wraps content in `SafeAreaProvider` (from `react-native-safe-area-context`) and renders the RN CLI default `NewAppScreen` — this will be replaced by the GIF screen described in `tasks.md`.
- No navigation library, state management library, or HTTP client is installed yet — these get added as part of the GIF feature build-out.
- TypeScript config extends `@react-native/typescript-config`; Babel uses `@react-native/babel-preset`; Metro uses `@react-native/metro-config` defaults (no custom resolver/transformer config).
- ESLint extends `@react-native` config; Prettier uses single quotes, trailing commas, and `arrowParens: avoid`.
