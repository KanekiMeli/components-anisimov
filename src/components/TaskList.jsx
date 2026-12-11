const tasks = ['Позавтракать', 'Проверить почту', 'Сделать зарядку', 'Выпить стакан воды']

function TaskList() {
  return (
    <section className="card">
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </section>
  )
}

export default TaskList
