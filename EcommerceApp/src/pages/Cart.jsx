import useCart from "../hooks/useCart";
import { Link } from "react-router-dom";

function Cart() {

  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (

    <div className="container mt-4">

      <h2>Cart</h2>

      {cart.map(item => (

        <div
          key={item.id}
          className="d-flex justify-content-between mb-3"
        >

          <span>{item.title}</span>

          <input
            type="number"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, Number(e.target.value))
            }
          />

          <button
            className="btn btn-danger"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>

        </div>

      ))}

      <h4>Total: ${total.toFixed(2)}</h4>

      <Link
        to="/checkout"
        className="btn btn-success mt-3"
      >
        Checkout
      </Link>

    </div>

  );
}

export default Cart;