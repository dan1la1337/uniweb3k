# Практика 3. Введение в JSX

Три компонента: карточка пользователя, список дел и приветствие по времени суток.

Как запустить:

```bash
npm install
npm run dev
```

## Файлы

| Файл | За что отвечает |
|---|---|
| `src/components/UserCard.jsx` | задача 1, карточка пользователя |
| `src/components/TodoList.jsx` | задача 2, список дел |
| `src/components/WelcomeBanner.jsx` | задача 3, утро или вечер |
| `src/App.jsx` | собирает три компонента на одной странице |
| `src/index.css` | стили |
| `package.json`, `vite.config.js`, `index.html`, `src/main.jsx` | запуск проекта, разобраны в практике 2 |

## src/components/UserCard.jsx

```jsx
const firstName = 'Иван'
const lastName = 'Петров'
const age = 17
const avatarUrl = 'https://i.pravatar.cc/150?img=12'
```
Переменные с данными пользователя: имя, фамилия, возраст и ссылка на аватар.

```jsx
const cardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  ...
}
```
Стили карточки в виде объекта. В JSX свойства CSS пишутся в camelCase: `alignItems` вместо `align-items`.

```jsx
<div className="user-card" style={cardStyle}>
```
Применяет объект стилей через атрибут `style`. Это первый способ стилизации из задания. Класс `user-card` — имя блока, от него строятся имена остальных классов карточки.

```jsx
<img className="user-card__avatar" src={avatarUrl} alt={firstName} />
```
Аватар. Ссылка подставляется из переменной через фигурные скобки. Класс `user-card__avatar` делает картинку круглой. Это второй способ стилизации, через `className`.

```jsx
<h2 className="user-card__name">{firstName} {lastName}</h2>
<p className="user-card__age">Возраст: {age}</p>
```
Имя, фамилия и возраст из переменных.

```jsx
<p className={age >= 18 ? 'user-card__badge user-card__badge--adult' : 'user-card__badge user-card__badge--minor'}>
  {age >= 18 ? 'Совершеннолетний' : 'Несовершеннолетний'}
</p>
```
Условие: если возраст 18 и больше, пишет «Совершеннолетний» на зелёном фоне, иначе «Несовершеннолетний» на красном. Ровно 18 лет тоже считается совершеннолетием.

## src/components/TodoList.jsx

```jsx
const todos = [
  { id: 1, text: 'Сделать практику по React', completed: true },
  ...
]
```
Массив дел. У каждого дела есть `id`, текст `text` и признак выполнения `completed`.

```jsx
<ul className="todo-list">
  {todos.map((todo) => (
    <li key={todo.id} className="todo-list__item">
```
`map` превращает каждый объект массива в строку списка. `key={todo.id}` даёт каждой строке уникальный ключ.

```jsx
<span className={todo.completed ? 'todo-list__mark todo-list__mark--done' : 'todo-list__mark'}>
  {todo.completed ? '✓' : '✕'}
</span>
{todo.text}
```
Если дело выполнено, перед текстом зелёная галочка «✓». Если нет, красный крестик «✕».

## src/components/WelcomeBanner.jsx

```jsx
function WelcomeBanner({ isMorning }) {
```
Компонент получает проп `isMorning`: `true` или `false`.

```jsx
<div className={isMorning ? 'welcome-banner welcome-banner--morning' : 'welcome-banner welcome-banner--evening'}>
  {isMorning ? '☀️ Доброе утро!' : '🌙 Добрый вечер!'}
</div>
```
Тернарный оператор прямо в JSX. Утром жёлтый фон, солнце и «Доброе утро!». Вечером тёмный фон, луна и «Добрый вечер!».

## src/App.jsx

```jsx
import UserCard from './components/UserCard'
import TodoList from './components/TodoList'
import WelcomeBanner from './components/WelcomeBanner'
```
Подключает три компонента.

```jsx
const hour = new Date().getHours()
```
Текущий час, от 0 до 23.

```jsx
<WelcomeBanner isMorning={hour < 12} />
```
До 12 часов передаёт `true`, после — `false`. Баннер сам решает, что показать.

```jsx
<h1 className="container__title">Карточка пользователя</h1>
<UserCard />

<h1 className="container__title">Список дел</h1>
<TodoList />
```
Выводит карточку и список дел под заголовками.

## src/index.css

| Классы | За что отвечают |
|---|---|
| `.container` | колонка шириной 480px по центру |
| `.container__title` | заголовки разделов страницы |
| `.user-card__avatar` | круглый аватар 80×80 |
| `.user-card__name`, `.user-card__age` | имя и возраст |
| `.user-card__badge`, `.user-card__badge--adult`, `.user-card__badge--minor` | плашка возраста: зелёная или красная |
| `.todo-list`, `.todo-list__item` | список дел без точек, каждое дело в белой полоске |
| `.todo-list__mark`, `.todo-list__mark--done` | крестик красный, галочка зелёная |
| `.welcome-banner`, `.welcome-banner--morning`, `.welcome-banner--evening` | баннер: светлый утром, тёмный вечером |

Имена классов построены по БЭМ: блок называется так же, как компонент (`TodoList` → `todo-list`), элементы через `__`, модификаторы через `--`.
