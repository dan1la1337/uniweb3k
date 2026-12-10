const todos = [
  { id: 1, text: 'Сделать практику по React', completed: true },
  { id: 2, text: 'Прочитать лекцию про JSX', completed: true },
  { id: 3, text: 'Сходить в магазин', completed: false },
  { id: 4, text: 'Подготовиться к экзамену', completed: false },
]

function TodoList() {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-list__item">
          <span className={todo.completed ? 'todo-list__mark todo-list__mark--done' : 'todo-list__mark'}>
            {todo.completed ? '✓' : '✕'}
          </span>
          {todo.text}
        </li>
      ))}
    </ul>
  )
}

export default TodoList
