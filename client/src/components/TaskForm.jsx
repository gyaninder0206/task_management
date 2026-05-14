const emptyTask = {
  title: "",
  description: "",
  status: "pending",
  dueDate: ""
};

function TaskForm({ formData, setFormData, onSubmit, isEditing, onCancel }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form className="task-form card" onSubmit={onSubmit}>
      <div className="section-heading">
        <span className="eyebrow">{isEditing ? "Edit Task" : "New Task"}</span>
        <h2>{isEditing ? "Update your task" : "Plan the next thing that matters"}</h2>
      </div>

      <label>
        Title
        <input
          type="text"
          name="title"
          placeholder="Prepare sprint board"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          placeholder="Add key notes, owners, or context"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </label>

      <div className="field-row">
        <label>
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label>
          Due Date
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="actions">
        <button className="primary-button" type="submit">
          {isEditing ? "Save Changes" : "Add Task"}
        </button>
        {isEditing && (
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              onCancel();
              setFormData(emptyTask);
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
