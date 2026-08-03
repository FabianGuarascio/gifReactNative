# GifReactNative

Visor de GIFs con scroll infinito hecho con React Native, consumiendo la API de [Giphy](https://developers.giphy.com/). Muestra los GIFs en trending y permite buscar por texto, con paginación infinita en ambos casos.

## Features

- Listado de GIFs trending con scroll infinito.
- Búsqueda de GIFs por texto (debounced), con estado de "sin resultados".
- GIFs animados nativamente en Android e iOS.
- Estados de carga inicial, carga de más páginas y error con reintento.
- Estilos con [NativeWind](https://www.nativewind.dev/) (Tailwind para React Native).

## Stack

- React Native CLI (no Expo) — React Native 0.86, React 19, TypeScript.
- [NativeWind](https://www.nativewind.dev/) + Tailwind CSS para estilos.

No hay librería de navegación ni de manejo de estado global — la app es una sola pantalla.

## Empezar

### Requisitos

- Node >= 22.11 (ver `engines` en `package.json`).
- Para Android: Android SDK (`ANDROID_HOME`) y **JDK 17** (no una versión más nueva — ver nota abajo).
- Para iOS: macOS con Xcode y CocoaPods (`bundle install` / `bundle exec pod install`).
- Un emulador/simulador corriendo, o un dispositivo físico conectado.

Seguí la guía oficial de [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) de React Native si es la primera vez que configurás el entorno.

### Instalación

```sh
git clone <url-del-repo>
cd GifReactNative
npm install
```

La app ya trae una API key de Giphy hardcodeada en `src/api/giphyapi.ts`, así que funciona sin ningún paso de configuración extra después del `npm install`.

> **Nota:** esa key es la del autor del proyecto, embebida a propósito para que cualquiera pueda clonar y correr la app sin fricción. Como está en un repo público, puede ser usada por terceros o eventualmente rate-limitada/revocada por Giphy. Si vas a extender este proyecto o usarlo en serio, sacate tu propia key gratis en [developers.giphy.com](https://developers.giphy.com/dashboard/) y reemplazá el valor de `GIPHY_API_KEY` en `giphyapi.ts`.

### Correr la app

Primero levantá Metro:

```sh
npm start
```

Y en otra terminal, con Metro corriendo:

```sh
npm run android   # Android
npm run ios       # iOS (solo macOS)
```

Cualquier cambio nativo (dependencias que tocan `android/`/`ios/`, no solo JS/TS) requiere recompilar la app con `npm run android` / `npm run ios` de nuevo — un reload de Metro no alcanza.

### Otros comandos

```sh
npm run lint            # eslint .
npm test                # jest
npm test -- App.test     # correr un solo archivo de test
```

## Entorno en Windows

Este proyecto necesita `ANDROID_HOME` apuntando al Android SDK y `JAVA_HOME` apuntando a **JDK 17** (no más nuevo — JDK 24+ rompe el build nativo de CMake/prefab con un `IllegalStateException`). No apuntes `JAVA_HOME` al `jbr` embebido de Android Studio si resuelve a JDK 21+; usá una instalación separada de JDK 17 (por ejemplo, Temurin).

## Estructura del proyecto

```
App.tsx                      # entry point, monta GifListScreen
src/
  api/giphyapi.ts            # llamadas a la API de Giphy (trending y search)
  hooks/useGifs.ts            # hook de paginación + búsqueda con debounce
  components/GifItem.tsx      # una celda del listado (un GIF)
  screens/GifListScreen.tsx   # pantalla principal: buscador + FlatList
  types/giphy.model.ts        # tipos de la respuesta de Giphy
```

## Fuera de alcance (por ahora)

- Favoritos / persistencia.
- Navegación entre pantallas.
