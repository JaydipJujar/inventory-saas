import React, { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter
} from "lucide-react";

export default function KiranaStore() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Fruits & Vegetables",
    "Dairy",
    "Grains & Pulses",
    "Snacks",
    "Beverages",
    "Personal Care",
  ];

  const products = [
    { id: 1, name: "Fresh Tomatoes", category: "Fruits & Vegetables", price: 40, unit: "kg", image: "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400" },
    { id: 2, name: "Fresh Milk", category: "Dairy", price: 60, unit: "liter", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400" },
    { id: 3, name: "Basmati Rice", category: "Grains & Pulses", price: 150, unit: "kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400" },
    { id: 4, name: "Potato Chips", category: "Snacks", price: 30, unit: "pack", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400" },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">Kirana Store</h1>

          <div className="flex items-center gap-4">
            <ShoppingCart />
            <span className="font-semibold">{cart.length}</span>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-green-600 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Fresh Groceries Delivered
        </h2>
        <p className="text-lg">Affordable • Fresh • Fast</p>
      </section>

      {/* CATEGORIES */}
      <section className="py-6 bg-white">
        <div className="flex gap-4 justify-center flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full ${
                selectedCategory === cat
                  ? "bg-green-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-12 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div key={p.id} className="bg-white rounded shadow hover:shadow-lg">
              <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-green-600 font-semibold">₹{p.price}</p>
                <button
                  onClick={() => addToCart(p)}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        © 2025 Kirana Store
      </footer>
    </div>
  );
}
