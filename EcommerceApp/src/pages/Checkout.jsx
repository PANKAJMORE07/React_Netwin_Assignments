import { useState } from "react";
import useCart from "../hooks/useCart";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const { cart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!form.name || !form.email || !form.address) {
      alert("Please fill all fields");
      return;
    }

    alert("Order placed successfully!");

    localStorage.removeItem("cart");

    navigate("/");

  };

  return (

    <div className="container mt-5">

      <h2 className="mb-4">Checkout</h2>

      <div className="row">

        {/* Checkout Form */}
        <div className="col-md-6">

          <form onSubmit={handleSubmit}>

            <input
              className="form-control mb-3"
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-3"
              placeholder="Address"
              name="address"
              value={form.address}
              onChange={handleChange}
            />

            <button className="btn btn-success">
              Place Order
            </button>

          </form>

        </div>

        {/* Order Summary */}
        <div className="col-md-6">

          <div className="card p-3">

            <h5>Order Summary</h5>

            {cart.map((item) => (

              <div
                key={item.id}
                className="d-flex justify-content-between mb-2"
              >

                <span>
                  {item.title.slice(0, 25)}...
                </span>

                <span>
                  ${item.price} × {item.quantity}
                </span>

              </div>

            ))}

            <hr />

            <h4>Total: ${total.toFixed(2)}</h4>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Checkout;