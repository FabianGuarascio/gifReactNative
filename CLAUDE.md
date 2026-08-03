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

## Styling

Styling uses **NativeWind** (Tailwind classes via `className`, configured in `tailwind.config.js`/`babel.config.js`/`metro.config.js`, global styles in `global.css`). NativeWind requires `react-native-reanimated` + `react-native-worklets` as native dependencies (see `react-native-css-interop`'s peer deps), so changes to these config files need a native rebuild (`npm run android`), not just a JS reload.

**Known gotcha:** in `src/components/GifItem.tsx`, the outer `View` that acts as the row root for the `FlatList` in `GifListScreen.tsx` intentionally uses plain `StyleSheet` (`styles.container`), not `className`. NativeWind resolves `className` styles one render after the initial paint; `FlatList` measures and caches each cell's height on that first paint, and doesn't reliably re-measure when the "real" style lands a moment later — so a row-root `View` styled with `className` (e.g. `flex-1`) collapses to a sliver. Confirmed by testing `className="flex-1 m-1"` on that specific `View` in isolation. This only affects the row-root element of a virtualized list; the `Image` inside it, and everything elsewhere in the screen (search bar, static containers), use `className` fine. Rule of thumb: keep the direct child rendered by `renderItem` in a `FlatList`/`VirtualizedList` on plain `StyleSheet`; `className` is safe everywhere else, including on that same row's descendants.
