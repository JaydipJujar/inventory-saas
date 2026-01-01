import { useEffect, useState } from "react";
import { getProducts } from "../utils/storage";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const totalProducts = products.length;

  const lowStockItems = products.filter(
    (p) => p.stock <= p.minStock
  );

  const recentUpdates = [...products]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={handleLogout}>Logout</button>

      <hr />

      <h3>Stats</h3>
      <p>Total Products: {totalProducts}</p>
      <p>Low Stock Items: {lowStockItems.length}</p>

      <hr />

      <h3>Quick Actions</h3>
      <Link to="/add-product">
        <button>Add Product</button>
      </Link>

      <Link to="/products" style={{ marginLeft: "10px" }}>
        <button>Update Stock</button>
      </Link>

      <hr />

      <h3>Low Stock Alerts</h3>
      {lowStockItems.length === 0 && <p>No low-stock items 🎉</p>}
      <ul>
        {lowStockItems.map((p) => (
          <li key={p.id}>
            {p.name} — Stock: {p.stock}
          </li>
        ))}
      </ul>

      <hr />

      <h3>Recently Updated Products</h3>
      <ul>
        {recentUpdates.map((p) => (
          <li key={p.id}>
            {p.name} (Updated: {new Date(p.updatedAt).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
