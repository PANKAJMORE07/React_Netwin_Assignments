import { useState, useEffect } from "react";
import { getProducts } from "../api/productService";

function useProducts() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetch = async () => {

      const data = await getProducts();

      setProducts(data);

      setLoading(false);

    };

    fetch();

  }, []);

  return { products, loading };
}

export default useProducts;