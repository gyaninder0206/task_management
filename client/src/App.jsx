import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask
} from "./services/taskService";

const initialFormState = {
  title: "",
  description: "",
  status: "pending",
  dueDate: ""
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        const data = await getTasks();
        setTasks(data);
      } catch (loadError) {
        setError("Unable to load tasks. Check the backend server and MongoDB Atlas URI.");
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingTaskId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      if (editingTaskId) {
        const updatedTask = await updateTask(editingTaskId, formData);
        setTasks((prev) => prev.map((task) => (task._id === editingTaskId ? updatedTask : task)));
      } else {
        const newTask = await createTask(formData);
        setTasks((prev) => [newTask, ...prev]);
      }

      resetForm();
    } catch (submitError) {
      setError("Unable to save the task. Please try again.");
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setFormData({
      title: task.title,
      description: task.description || "",
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.split("T")[0] : ""
    });
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));

      if (editingTaskId === id) {
        resetForm();
      }
    } catch (deleteError) {
      setError("Unable to delete the task. Please try again.");
    }
  };

  return (
    <div className="app-shell">
      <main className="layout">
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          isEditing={Boolean(editingTaskId)}
          onCancel={resetForm}
        />

        {error && <p className="error-banner">{error}</p>}
        {isLoading ? (
          <section className="card empty-state">
            <p>Loading tasks...</p>
          </section>
        ) : (
          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}

export default App;
