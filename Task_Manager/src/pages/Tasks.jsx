import { useState } from "react";
import useTasks from "../hooks/useTasks";
import useDebounce from "../hooks/useDebounce";

import TaskForm from "../components/TaskForm";
import SearchBar from "../components/SearchBar";

function Tasks() {

  const { tasks, deleteTask, setSelectedTask } = useTasks();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);


  const filtered = tasks.filter(task =>
    task.title.toLowerCase().includes(
      debouncedSearch.toLowerCase()
    )
  );

  return (

    <div className="container mt-4">

      <h2>Tasks</h2>

      <TaskForm />

      <SearchBar
        value={search}
        setValue={setSearch}
      />

    

      {filtered.map((task) => (

  <div className="card p-3 mb-2" key={task.id}>

    <div className="d-flex justify-content-between">

      <span>{task.title}</span>

      <div>

        <button
          className="btn btn-warning btn-sm me-2"
          onClick={() => setSelectedTask(task)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>

    </div>

  </div>

))}

    </div>

  );
}

export default Tasks;