# Система управления учебными заданиями

Учебный проект на Vue 3 + Vite. Реализованы CRUD-операции, фильтрация, поиск, сортировка, статистика, Pinia, Vue Router, localStorage и автоматизированные тесты.

## Запуск

```bash
npm install
npm run dev
```

## Проверка и сборка

```bash
npm test
npm run build
npm run preview
```

## Структура

- `src/components` — переиспользуемые компоненты интерфейса.
- `src/views` — страницы приложения.
- `src/stores/tasks.js` — состояние и бизнес-логика Pinia.
- `src/services/taskService.js` — чтение и запись localStorage.
- `src/router/index.js` — маршруты.
- `tests/tasks.spec.js` — автоматизированные тесты Vitest + Vue Test Utils.

## Хранение

Данные сохраняются в localStorage браузера. Это не серверная база данных: данные доступны только в текущем браузере и не синхронизируются между устройствами.
