import { useState } from "react";
import useProducts from "../hooks/useProducts";
import useDebounce from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";

function Products() {

  const { products, loading } = useProducts();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Search filter
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(
      debouncedSearch.toLowerCase()
    )
  );

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filtered.length / productsPerPage);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (

    <div className="container mt-4">

      <h2 className="mb-3">Products</h2>

      {/* Search */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search products..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Product Grid */}
      <div className="row">

        {currentProducts.map((product) => (

          <div
            className="col-md-3 mb-4"
            key={product.id}
          >
            <ProductCard product={product} />
          </div>

        ))}

      </div>

      {/* Pagination */}

      <nav>

        <ul className="pagination justify-content-center">

          {/* Previous */}

          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>

            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

          </li>

          {/* Page Numbers */}

          {[...Array(totalPages)].map((_, index) => (

            <li
              key={index}
              className={`page-item ${
                currentPage === index + 1 ? "active" : ""
              }`}
            >

              <button
                className="page-link"
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>

            </li>

          ))}

          {/* Next */}

          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >

            <button
              className="page-link"
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>

          </li>

        </ul>

      </nav>

    </div>

  );
}

export default Products;