# Chrome Extension Boilerplate

Модульный boilerplate для Chrome Extension (Manifest V3) с современным стеком: **Vue 3 + Composition API + TypeScript + TailwindCSS + Webpack 5**.

## ✨ Что внутри

| Часть | Стек | Описание |
|---|---|---|
| **popup** | Vue 3 (`<script setup>`) + vue-router + TailwindCSS + TS | UI-окно расширения, два маршрута: `/` (Hello world) и `/about` |
| **background** | TypeScript | MV3 service worker, роутер сообщений, работа с `chrome.storage` |
| **content** | TypeScript | Скрипт инъекции в страницы (isolated world), доступ к DOM |
| **build** | Webpack 5 | Три независимые entry-points: `popup`, `background`, `content` |

## 📁 Структура проекта

```
chrome-extension-boilerplate/
├── public/
│   ├── manifest.json          # MV3 manifest
│   ├── popup.html             # HTML-шаблон popup
│   └── icons/                 # Иконки 16/32/48/128
├── src/
│   ├── popup/
│   │   ├── main.ts            # точка входа Vue-приложения
│   │   ├── App.vue            # корневой компонент + навигация
│   │   ├── styles.css         # @tailwind директивы
│   │   ├── router/index.ts    # vue-router (memory history)
│   │   ├── views/
│   │   │   ├── Home.vue       # Hello world + counter + ping background
│   │   │   └── About.vue
│   │   └── components/        # переиспользуемые компоненты
│   ├── background/
│   │   └── index.ts           # service worker
│   ├── content/
│   │   └── index.ts           # content script
│   └── shims-vue.d.ts         # типы для .vue-файлов
├── scripts/
│   └── zip.js                 # упаковка dist/ → extension.zip
├── webpack.config.js          # модульная конфигурация
├── tsconfig.json              # TS strict, path aliases
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🚀 Быстрый старт

```bash
# 1. Установка зависимостей
npm install

# 2. Режим разработки (watch mode)
npm run dev

# 3. Production-сборка в dist/
npm run build

# 4. Сборка + упаковка в extension.zip
npm run zip
```

### Загрузка в Chrome для разработки

1. Запусти `npm run dev` (или `npm run build`).
2. Открой `chrome://extensions/`.
3. Включи **Developer mode** (правый верхний угол).
4. Нажми **Load unpacked** → выбери папку `dist/`.
5. Кликни по иконке расширения — откроется popup с "Hello, world".

После каждого изменения исходников webpack пересоберёт `dist/`. В Chrome нажми кнопку «Reload» (🔄) рядом с расширением, чтобы подхватить изменения. Для content script — дополнительно перезагрузи целевую вкладку.

## 🛠 npm-команды

| Команда | Что делает |
|---|---|
| `npm run dev` | Сборка в `dist/` в режиме development + watch. Source maps включены. |
| `npm run build` | Production-сборка с минификацией. |
| `npm run zip` | Полный production-build + упаковка `dist/` в `extension.zip` (готов к загрузке в Chrome Web Store). |
| `npm run clean` | Удаляет `dist/` и `extension.zip`. |

## 🧩 Модульность

Webpack собирает три **независимых** бандла:

```js
entry: {
  popup:      './src/popup/main.ts',       // → dist/popup.js  + dist/popup.css
  background: './src/background/index.ts', // → dist/background.js
  content:    './src/content/index.ts'     // → dist/content.js
}
```

`splitChunks: false` — обязательно для MV3. Service worker и content script должны быть монолитными файлами без динамических импортов чанков, иначе Chrome их не загрузит.

### Path aliases

В `tsconfig.json` и `webpack.config.js` настроены алиасы:

```ts
import { something } from '@popup/components/Foo.vue';
import { helper }    from '@background/utils';
import { injector }  from '@content/dom';
```

## 💬 Коммуникация между частями

Все три модуля общаются через `chrome.runtime.sendMessage` / `onMessage`. В `background/index.ts` реализован роутер сообщений:

```ts
// popup или content:
const res = await chrome.runtime.sendMessage({ type: 'PING' });
// → { reply: 'pong from background' }

// Чтение/запись storage через background:
await chrome.runtime.sendMessage({ type: 'SET_STORAGE', payload: { foo: 'bar' } });
const data = await chrome.runtime.sendMessage({ type: 'GET_STORAGE', key: 'foo' });
```

## 🎨 TailwindCSS

Конфиг в `tailwind.config.js`. Кастомная палитра `brand` (синий) уже подключена. Подключение через PostCSS, CSS извлекается в отдельный файл `popup.css` через `mini-css-extract-plugin`.

## 🧭 vue-router

Используется **memory history** (`createMemoryHistory`), а не hash/web history. Popup живёт один сеанс, URL ему не нужен — memory history избегает лишних редиректов и работает без `chrome-extension://` префиксов.

## 🔒 MV3 особенности

- **Service worker засыпает** через 30 секунд бездействия. Не храни состояние в переменных модуля — используй `chrome.storage`.
- **CSP** в манифесте запрещает `eval()` и `unsafe-inline`. Vue работает в runtime-compile режиме через `vue.esm-bundler.js` — но только потому, что шаблоны прекомпилируются на этапе сборки `vue-loader`.
- **Permissions**: по умолчанию подключены `storage` и `activeTab`. Добавляй только то, что реально нужно — лишние permissions = жёсткий ревью в Chrome Web Store.

## 📦 Публикация в Chrome Web Store

1. `npm run zip` → получишь `extension.zip`.
2. Зайди в [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) ($5 за регистрацию аккаунта).
3. Загрузи `extension.zip`, заполни описание, скриншоты, privacy policy.
4. Отправь на ревью (медианно ~1–3 дня).

## 🧰 Технологии

- [Vue 3.4](https://vuejs.org/) — Composition API, `<script setup>`
- [vue-router 4](https://router.vuejs.org/) — memory history
- [TypeScript 5.4](https://www.typescriptlang.org/) — strict mode
- [TailwindCSS 3.4](https://tailwindcss.com/) — utility-first CSS
- [Webpack 5](https://webpack.js.org/) — modular bundler
- [@types/chrome](https://www.npmjs.com/package/@types/chrome) — типы Chrome API

## 📄 Лицензия

MIT — используй как хочешь.
