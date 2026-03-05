import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useTasks from "../hooks/useTasks";

function Dashboard() {

  const { user, logout } = useAuth();
  const { tasks } = useTasks();

  const navigate = useNavigate();

  const totalTasks = tasks.length;
  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (

    <div className="container mt-4">


      <div className="card shadow-sm mb-4">
        <div className="card-body d-flex justify-content-between align-items-center">

          <div>
            <h4 className="mb-1">
              Welcome, {user?.username}
            </h4>
            <p className="text-muted mb-0">
              Manage your tasks efficiently
            </p>
          </div>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      </div>


      <div className="card shadow-sm">

        <div className="card-body">

          <h5 className="mb-3">Quick Actions</h5>

          <button
            className="btn btn-primary me-2"
            onClick={() => navigate("/tasks")}
          >
            View Tasks
          </button>

          <button
            className="btn btn-success"
            onClick={() => navigate("/tasks")}
          >
            Add Task
          </button>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;