import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import { NavLink, Outlet } from "react-router-dom";

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newProduct, setNewProduct] = useState({ name: "", price: "", qty: "" });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const savedSales = JSON.parse(localStorage.getItem("sales")) || [];
    setProducts(savedProducts);
    setSales(savedSales);
  }, []);

  // Save products whenever they change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Dynamic stats
  const totalProducts = products.length;
  const lowStockCount = products.filter((p) => Number(p.qty) < 5).length;
  const todaySales = sales.filter((s) => {
    const today = new Date().toLocaleDateString();
    return new Date(s.date).toLocaleDateString() === today;
  }).length;

  // Add product
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.qty) return;
    setProducts([
      ...products,
      {
        ...newProduct,
        price: parseFloat(newProduct.price), // ✅ ensure number
        qty: parseInt(newProduct.qty, 10), // ✅ ensure number
      },
    ]);
    setNewProduct({ name: "", price: "", qty: "" });
    document.getElementById("addModal").close();
  };

  // Filtered products for search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">AgroBill</h2>
        <nav>
          {/* ✅ Added "end" for Home so only exact /dashboard matches */}
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard/inventory"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Inventory
          </NavLink>
          <NavLink
            to="/dashboard/billing"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Billing
          </NavLink>
          <NavLink
            to="/dashboard/customers"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Customers
          </NavLink>
          <NavLink
            to="/dashboard/reports"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Reports
          </NavLink>
          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Settings
          </NavLink>
          <a href="/">Logout</a> {/* keep logout as simple link */}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Top Navbar */}
        <header className="topbar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="actions">
            <button
              onClick={() => document.getElementById("addModal").showModal()}
            >
              ➕ Add Product
            </button>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </header>

        {/* Summary Cards */}
        <section className="cards">
          <div className="card">Total Products: {totalProducts}</div>
          <div className="card">Today's Sales: {todaySales}</div>
          <div className="card">Low Stock: {lowStockCount}</div>
        </section>

        {/* Product Table */}
        <section className="table-section">
          <h3>Inventory</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p, i) => (
                <tr key={i} className={Number(p.qty) < 5 ? "low-stock" : ""}>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Recent Sales */}
        <section className="sales-section">
          <h3>Recent Sales</h3>
          {sales.length === 0 ? (
            <p>No sales yet</p>
          ) : (
            <ul>
              {sales.slice(0, 5).map((s, i) => (
                <li key={i}>
                  {s.product} - ₹{s.amount} ({new Date(s.date).toLocaleString()})
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ✅ Outlet renders nested pages */}
        <Outlet />
      </main>

      {/* Add Product Modal */}
      <dialog id="addModal" className="modal">
        <h2>Add New Product</h2>
        <input
          type="text"
          placeholder="Name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newProduct.qty}
          onChange={(e) =>
            setNewProduct({ ...newProduct, qty: e.target.value })
          }
        />
        <button onClick={handleAddProduct}>Add</button>
        <button onClick={() => document.getElementById("addModal").close()}>
          Cancel
        </button>
      </dialog>
    </div>
  );
}
