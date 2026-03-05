import useCart from "../hooks/useCart";
import { Link } from "react-router-dom";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (

    <div className="card h-100">

      <img
        src={product.image}
        className="card-img-top"
        style={{ height: "200px", objectFit: "contain" }}
      />

      <div className="card-body">

        <h6>{product.title}</h6>

        <p>${product.price}</p>

        <Link
          to={`/products/${product.id}`}
          className="btn btn-outline-primary btn-sm me-2"
        >
          View
        </Link>

        <button
          className="btn btn-primary btn-sm"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

      </div>

    </div>

  );
}

export default ProductCard;