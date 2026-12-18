# Курсовая работа: автосалон «Мотор»

Две страницы: каталог автомобилей и страница тюнинга выбранного автомобиля с итоговой ценой и заявкой.

## Запуск

```bash
cd 08-kursovaya-avtosalon
npm install
npm run dev
```

Проверка кода: `npm run lint`. Сборка: `npm run build`.

## Какие темы лабораторных работ где используются

| Тема                   | Где в коде                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1. БЭМ                 | файлы `*.css` рядом с компонентами: `car-card__title`, `status-message--error`                                     |
| 2. Введение в React    | `index.html`, `src/main.jsx`, `src/App.jsx`                                                                        |
| 3. JSX                 | пропсы в `CarCard` и `TuningOption`, списки через `map` с `key`, условный вывод через `&&`                         |
| 4. Структура проекта   | папки `api`, `components`, `data`, `hooks`, `pages`, `utils`; абсолютные пути в `vite.config.js` и `jsconfig.json` |
| 5. Состояние и события | `useState`, `onChange` (поиск, флажки, поля формы), `onSubmit` (форма заявки)                                      |

Дополнительно по требованиям к курсовой: маршруты React Router (`src/App.jsx`), загрузка данных с сообщениями «Загрузка…» и об ошибке (`src/api/carsApi.js`, `src/hooks/useCars.js`), форма с проверкой полей (`src/components/RequestForm.jsx`, `src/utils/validateRequest.js`).

## Файлы

- `src/App.jsx` — шапка и два маршрута: `/` и `/tuning/:carId`.
- `src/pages/CatalogPage.jsx` — каталог и поиск.
- `src/pages/TuningPage.jsx` — опции тюнинга, расчёт цены и мощности.
- `src/components/RequestForm.jsx` — форма заявки.
- `src/hooks/useCars.js` — загрузка автомобилей из `public/api/cars.json`.
- `docs/poyasnitelnaya-zapiska.docx` — пояснительная записка.
