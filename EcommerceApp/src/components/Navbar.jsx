import { Link, useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart";
import useAuth from "../hooks/useAuth";

function Navbar() {

  const { cart } = useCart();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">

      <div className="container">

        <Link className="navbar-brand" to="/">
          E-Shop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                Cart
                <span className="badge bg-warning text-dark ms-2">
                  {cartCount}
                </span>
              </Link>
            </li>

          </ul>

          {/* Right Side */}

          <div className="d-flex align-items-center">

            {user ? (

              <>
                <span className="text-white me-3">
                  {user.email}
                </span>

                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>

            ) : (

              <>
                <Link
                  to="/login"
                  className="btn btn-outline-light btn-sm me-2"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="btn btn-warning btn-sm"
                >
                  Signup
                </Link>
              </>

            )}

          </div>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;