import { createContext, useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTaskAPI,
  deleteTaskAPI
} from "../api/taskService";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);

    useEffect(() => {

    const fetchTasks = async () => {

      const data = await getTasks();

      const mapped = data.slice(0, 15).map(t => ({
        id: t.id,
        title: t.title,
        description: "Task description",
        status: t.completed ? "completed" : "pending",
        priority: "medium"
      }));

      setTasks(mapped);

    };

    fetchTasks();

  }, []);

  const addTask = async (task) => {

    const newTask = await createTask(task);

    setTasks(prev => [...prev, { ...task, id: newTask.id }]);

  };



const updateTask = async (id, updatedTask) => {

    await updateTaskAPI(id, updatedTask);

    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );

  };


  const deleteTask = async (id) => {

    await deleteTaskAPI(id);

    setTasks(prev => prev.filter(task => task.id !== id));

  };

  
  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        addTask,
        updateTask,
        deleteTask,
        selectedTask,
        setSelectedTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};