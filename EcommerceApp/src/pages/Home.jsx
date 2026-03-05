import { Link } from "react-router-dom";

function Home() {

  return (

    <div className="container mt-5 text-center">

      <h1>Welcome to Product Explorer</h1>

      <p className="text-muted">
        Browse amazing products and add them to your cart
      </p>

      <Link
        to="/products"
        className="btn btn-primary mt-3"
      >
        Explore Products
      </Link>

    </div>

  );

}

export default Home;