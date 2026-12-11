# Задачи на компоненты в React

Решение пяти задач из PDF «Задачи на создание компонентов в React».

![Скриншот страницы](preview.png)

## Компоненты

| Компонент | Файл | Что рендерит |
| --- | --- | --- |
| `Greeting` | `src/components/Greeting.jsx` | `<h1>Привет, мир!</h1>` и `<p>Это мой первый React-компонент</p>` |
| `TaskList` | `src/components/TaskList.jsx` | `<ul>` из 4 `<li>`: «Позавтракать», «Проверить почту», «Сделать зарядку», «Выпить стакан воды» |
| `ActionButton` | `src/components/ActionButton.jsx` | `<button>Нажми меня</button>` и статический `<p>Кнопка пока не нажата</p>` (без состояния) |
| `ProfileCard` | `src/components/ProfileCard.jsx` | Карточка: имя, должность, описание и 3 навыка (HTML, CSS, React) |
| `ImageGallery` | `src/components/ImageGallery.jsx` | 3 `<img>` в ряд, у каждого есть `alt` |

Все компоненты подключены в `src/App.jsx` и отображаются на одной странице.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`. Предпросмотр собранной версии: `npm run preview`.

## Структура

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/images/       # 3 SVG-заглушки для галереи
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── Greeting.jsx
        ├── TaskList.jsx
        ├── ActionButton.jsx
        ├── ProfileCard.jsx
        └── ImageGallery.jsx
```

## Примечания

- Внешние сервисы картинок-заглушек (Unsplash, picsum) из этой сети недоступны,
  поэтому в `public/images/` лежат локальные SVG — галерея работает без интернета.
- `ActionButton` не использует `useState` и обработчики: текст в абзаце всегда
  остаётся «Кнопка пока не нажата».
