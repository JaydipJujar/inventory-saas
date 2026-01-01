import { useEffect, useState } from "react";
import { getProducts, saveProducts } from "../utils/storage";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [qty, setQty] = useState({});

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [stockFilter, setStockFilter] = useState("");

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const updateStock = (id, type) => {
    const updated = products.map((p) => {
      if (p.id === id) {
        let newStock =
          type === "IN" ? p.stock + (qty[id] || 0) : p.stock - (qty[id] || 0);

        if (newStock < 0) {
          alert("Stock cannot be negative");
          return p;
        }

        return {
          ...p,
          stock: newStock,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    saveProducts(updated);
    setProducts(updated);
  };

  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    saveProducts(updated);
    setProducts(updated);
  };

  const filteredProducts = products.filter((p) => {
    const matchesName = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = categoryFilter
      ? p.category === categoryFilter
      : true;

    const matchesStock =
      stockFilter === "low"
        ? p.stock <= p.minStock
        : stockFilter === "out"
        ? p.stock === 0
        : true;

    return matchesName && matchesCategory && matchesStock;
  });

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      <h2>Products</h2>

      <Link to="/add-product">
        <button>Add Product</button>
      </Link>

      <hr />

      <h3>Search & Filters</h3>

      <input
        placeholder="Search by name"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setCategoryFilter(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select onChange={(e) => setStockFilter(e.target.value)}>
        <option value="">All Stock</option>
        <option value="low">Low Stock</option>
        <option value="out">Out of Stock</option>
      </select>

      <hr />

      {filteredProducts.length === 0 && <p>No matching products</p>}

      <ul>
        {filteredProducts.map((p) => (
          <li key={p.id}>
            <b>{p.name}</b> | {p.category} | Stock: {p.stock}

            <input
              type="number"
              placeholder="Qty"
              onChange={(e) =>
                setQty({ ...qty, [p.id]: Number(e.target.value) })
              }
              style={{ width: "60px", marginLeft: "10px" }}
            />

            <button onClick={() => updateStock(p.id, "IN")}>Stock In</button>
            <button onClick={() => updateStock(p.id, "OUT")}>Stock Out</button>

            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
