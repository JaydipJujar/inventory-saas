import { useEffect, useState } from "react";
import { getProducts } from "../utils/storage";

function PublicProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <div>
      <h2>Available Products</h2>

      {products.length === 0 && <p>No products available</p>}

      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "10px" }}>
            <b>{p.name}</b> — ₹{p.price}

            {p.stock > 0 ? (
              <span style={{ color: "green", marginLeft: "10px" }}>
                In Stock
              </span>
            ) : (
              <span style={{ color: "red", marginLeft: "10px" }}>
                Out of Stock
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PublicProducts;
