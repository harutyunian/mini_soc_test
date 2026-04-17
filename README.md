# Mecenate — лента публикаций (тестовое задание)

Мобильное приложение на **React Native + Expo**: экран ленты постов от подписок для платформы Mecenate (аналог Patreon/Boosty).

## Стек

- TypeScript, **Expo Router** (stack: `index` + `modal`)
- **TanStack React Query** — серверное состояние: бесконечная лента (`useInfiniteQuery`), pull-to-refresh, повтор при ошибке
- **MobX** — клиентский store с `userId` для заголовка `Authorization: Bearer` (без дублирования кэша постов)
- **@shopify/flash-list** — виртуализация списка (v2, рассчитан на New Architecture)
- Дизайн-токены: [`constants/tokens.ts`](constants/tokens.ts)
- **Удалённые изображения**: [`components/ui/remote-image.tsx`](components/ui/remote-image.tsx) — заголовки запроса, `recyclingKey` для списка, отказ от `.webm`/видео-URL как «картинки», запасной плейсхолдер при ошибке

## Архитектура (кратко)

```
app/
  index.tsx          → точка входа, реэкспорт экрана ленты
  _layout.tsx        → QueryClientProvider + навигация
features/feed/
  screens/           → экран ленты (FlashList)
  components/        → карточка поста, ошибка, paid-заглушка
  hooks/             → useFeedInfiniteQuery
lib/api/             → HTTP-клиент и DTO под OpenAPI
lib/query/keys.ts    → ключи React Query (единая точка)
stores/              → MobX AuthStore
providers/           → провайдеры приложения
```

## Запуск

1. Установите зависимости:

   ```bash
   npm install
   ```

2. (Необязательно) Скопируйте переменные окружения:

   ```bash
   cp .env.example .env
   ```

   Отредактируйте `.env` при необходимости.

3. Запустите Metro:

   ```bash
   npx expo start
   ```

4. Откройте приложение в **Expo Go** (сканирование QR-кода) или в симуляторе iOS/Android.

**Замечание:** FlashList v2 ориентирован на **New Architecture** (`newArchEnabled` в `app.json`). При отключении новой архитектуры список может работать некорректно — используйте FlashList v1 или FlatList.

## Переменные окружения

| Переменная | Описание | Значение по умолчанию |
|------------|----------|------------------------|
| `EXPO_PUBLIC_API_BASE_URL` | Базовый URL API | `https://k8s.mectest.ru/test-app` |
| `EXPO_PUBLIC_USER_ID` | UUID пользователя для заголовка `Authorization: Bearer` | Встроенный тестовый UUID в коде |

Бэкенд принимает **любой валидный UUID** в качестве Bearer-токена.

## API

Спецификация: [OpenAPI](https://k8s.mectest.ru/test-app/openapi.json).

## Лицензия

Private / учебный проект.
