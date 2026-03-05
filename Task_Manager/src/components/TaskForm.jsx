import { useState, useEffect } from "react";
import useTasks from "../hooks/useTasks";

function TaskForm() {

  const {
    addTask,
    updateTask,
    selectedTask,
    setSelectedTask
  } = useTasks();

  const [title, setTitle] = useState("");

  useEffect(() => {

    if (selectedTask) {
      setTitle(selectedTask.title);
    }

  }, [selectedTask]);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title) return;

    if (selectedTask) {

      updateTask(selectedTask.id, {
        ...selectedTask,
        title
      });

      setSelectedTask(null);

    } else {

      addTask({
        title,
        description: "Task description",
        status: "pending",
        priority: "medium"
      });

    }

    setTitle("");

  };

  return (

    <form className="d-flex mb-3" onSubmit={handleSubmit}>

      <input
        className="form-control me-2"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="btn btn-primary">

        {selectedTask ? "Update Task" : "Add Task"}

      </button>

    </form>

  );
}

export default TaskForm;