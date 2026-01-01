import { useState } from "react";
import { getProducts, saveProducts } from "../utils/storage";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [unit, setUnit] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [minStock, setMinStock] = useState("");

  const navigate = useNavigate();

  const handleAdd = () => {
    const products = getProducts();

    const newProduct = {
      id: Date.now(),
      name,
      category,
      unit,
      price: Number(price),
      stock: Number(stock),
      minStock: Number(minStock),
      updatedAt: new Date().toISOString()
    };

    products.push(newProduct);
    saveProducts(products);

    navigate("/products");
  };

  return (
    <div>
      <h2>Add Product</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br />

      <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} />
      <br />

      <input placeholder="Unit (pcs/kg/litre)" onChange={(e) => setUnit(e.target.value)} />
      <br />

      <input placeholder="Price" type="number" onChange={(e) => setPrice(e.target.value)} />
      <br />

      <input placeholder="Current Stock" type="number" onChange={(e) => setStock(e.target.value)} />
      <br />

      <input placeholder="Minimum Stock" type="number" onChange={(e) => setMinStock(e.target.value)} />
      <br />

      <button onClick={handleAdd}>Add Product</button>
    </div>
  );
}

export default AddProduct;
