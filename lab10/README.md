# Лабораторна 10 - React.js

Той самий додаток (текст про захоплення) зроблено двома способами.
У кожному є **класова** компонента (`GuitarIntro`) і **функціональна**
компонента (`GuitarFacts`), які виводяться по центру сторінки.

## 1. Підключення через CDN (тека `cdn/`)

React і ReactDOM підключені тегами `<script>` з unpkg, без збірки.
Відкрити `cdn/index.html` у браузері або через локальний сервер
(`python -m http.server`).

## 2. Через утиліту create-react-app (тека `cra/`)

Проєкт створено командою `npx create-react-app cra`, компоненти у `cra/src/`.

```
cd cra
npm install
npm start      # дев-сервер на http://localhost:3000
npm run build  # збірка у теку build
```
