import { useState } from 'react'

function TaskTracker() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')

  function addTask(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    setTasks([...tasks, { id: Date.now(), text: value, completed: false }])
    setText('')
  }

  function removeTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  return (
    <div className="card task-tracker">
      <h2 className="card__title">Трекер задач</h2>
      <form className="task-tracker__form" onSubmit={addTask}>
        <input
          className="task-tracker__input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Новая задача"
        />
        <button className="button" type="submit">Добавить</button>
      </form>

      <ul className="task-tracker__list">
        {tasks.map((task) => (
          <li key={task.id} className="task-tracker__item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span className={task.completed ? 'task-tracker__text task-tracker__text--done' : 'task-tracker__text'}>
              {task.text}
            </span>
            <button className="button button--danger" onClick={() => removeTask(task.id)}>Удалить</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="task-tracker__empty">Задач пока нет</p>}
    </div>
  )
}

export default TaskTracker
