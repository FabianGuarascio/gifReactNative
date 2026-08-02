# Tasks: Giphy infinite-scroll GIF viewer

Plan para reemplazar la pantalla de bienvenida por defecto con un listado de GIFs de Giphy con scroll infinito.

## 1. Configuración de la API key
- [x] Instalar `react-native-dotenv`.
- [x] Crear `.env` en la raíz con `GIPHY_API_KEY=...` y agregarlo a `.gitignore`.
- [x] Configurar `babel.config.js` para el plugin `module:react-native-dotenv`.
- [x] Crear `.env.example` (sin la key real) para referencia.

## 2. Capa de datos (`src/api/giphy.ts`)
- [x] Función `fetchTrendingGifs(offset: number, limit: number)` que llama a `https://api.giphy.com/v1/gifs/trending`.
- [x] Tipar la respuesta de Giphy (al menos `id`, `images.fixed_width.url`, `images.fixed_width.width/height`).
- [x] Manejo de errores de red/HTTP (status no-2xx).

## 3. Hook de paginación (`src/hooks/useGifs.ts`)
- [x] Estado: lista acumulada de gifs, `offset`, `loading` (carga inicial), `loadingMore` (paginación), `error`, `hasMore`.
- [x] Función `loadMore()` que evita llamadas duplicadas si ya está cargando o no hay más resultados.
- [x] Cortar `hasMore` cuando la respuesta viene vacía.

## 4. UI (`src/components/GifItem.tsx` y `src/screens/GifListScreen.tsx`)
- [x] `GifItem`: renderiza un GIF con `Image` (RN soporta GIF nativamente), con aspect ratio correcto.
- [x] `GifListScreen`: `FlatList` con `numColumns={2}`, `onEndReached` → `loadMore()`, `onEndReachedThreshold={0.5}`.
- [x] `ListFooterComponent` con `ActivityIndicator` mientras `loadingMore`.
- [x] Estado de carga inicial (spinner de pantalla completa) y estado de error con reintento.

## 5. Integración
- [ ] Reemplazar `NewAppScreen` en `App.tsx` por `GifListScreen`.
- [ ] Probar en el emulador Android: scroll, carga de más páginas, estados de error (ej. sin conexión).

## Fuera de alcance (por ahora)
- Búsqueda de GIFs (solo trending).
- Favoritos / persistencia.
- Navegación entre pantallas.
