# Календарь дня (Express.js + React)

## Вариант задания
Календарь дня — показывает исторические события, рождения и смерти за выбранную дату.

## Использованные технологии
- Backend: Node.js, Express.js, Axios
- Frontend: React (Create React App)
- Внешний источник данных: https://history.muffinlabs.com

## Структура проекта
- `/backend` — сервер Express
- `/frontend` — клиент React (сборка копируется в backend/public)

## Как запустить
1. Перейдите в папку `backend`
2. `npm install`
3. `npm run dev`

Откройте http://localhost:3000

## Выполненные требования задания
- Базовый Express-сервер ✓
- Маршруты GET с query и path параметрами ✓
- express.json() и express.urlencoded() ✓
- Собственный middleware (logger.js) ✓
- Раздача статических файлов (express.static) ✓
- Разделение логики: routes + controllers ✓
- Обработка запросов к внешнему API ✓
- Полноценный frontend на React ✓

## Скриншоты
См. папку `/screenshots`