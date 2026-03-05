import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Login() {

  const { login, isAuthenticated } = useAuth();

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {

    if (isAuthenticated) {
      navigate("/dashboard");
    }

  }, [isAuthenticated]);

  const handleSubmit = (e) => {

    e.preventDefault();

    const success = login(username, password);

    if (success) {
      navigate("/dashboard");
    }

  };

  return (

    <div className="container mt-5">

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success">
          Login
        </button>

      </form>

      <p className="mt-3">
        No account? <Link to="/signup">Signup</Link>
      </p>

    </div>
  );
}

export default Login;