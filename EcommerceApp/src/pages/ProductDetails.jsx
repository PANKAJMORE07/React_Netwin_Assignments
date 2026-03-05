import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../api/productService";
import useCart from "../hooks/useCart";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {

    const fetchProduct = async () => {

      const data = await getProductById(id);

      setProduct(data);

    };

    fetchProduct();

  }, [id]);

  if (!product) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (

    <div className="container mt-5">

      <div className="row">

        <div className="col-md-5 text-center">

          <img
            src={product.image}
            style={{ maxHeight: "350px", objectFit: "contain" }}
            className="img-fluid"
          />

        </div>

        <div className="col-md-7">

          <h3>{product.title}</h3>

          <p className="text-muted">{product.category}</p>

          <p>{product.description}</p>

          <h4 className="text-success">${product.price}</h4>

          <button
            className="btn btn-primary mt-3"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProductDetails;