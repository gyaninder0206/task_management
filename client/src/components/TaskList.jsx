function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return (
      <section className="card empty-state">
        <p>No tasks yet. Create your first one to get moving.</p>
      </section>
    );
  }

  return (
    <section className="task-grid">
      {tasks.map((task) => (
        <article className="card task-card" key={task._id}>
          <div className="task-card-header">
            <span className={`status-chip status-${task.status}`}>{task.status}</span>
            <span className="task-date">
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}
            </span>
          </div>

          <h3>{task.title}</h3>
          <p>{task.description || "No description provided."}</p>

          <div className="task-card-footer">
            <button className="secondary-button" type="button" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="danger-button" type="button" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}

export default TaskList;
