import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/dashboard">
        Task Manager
      </Link>

      <div>
        <Link className="btn btn-outline-light me-2" to="/tasks">
          Tasks
        </Link>

        {user && (
          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
