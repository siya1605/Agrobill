import React from "react";
import "./App.css";
import { useNavigate, Link } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="navbar">
        <div className="logo">AgroBill</div>
        <nav>
          <Link to="/#features">Features</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </header>

      <section className="hero">
        <h1>Smart Billing for Agriculture Shops</h1>
        <p>
          Fast, reliable, and offline-ready — manage products, billing, and
          customers all in one place.
        </p>
        <div className="buttons">
          <button className="primary-btn">Start Billing</button>
          <button
            className="secondary-btn"
            onClick={() => navigate("/dashboard")}
          >
            View Dashboard
          </button>
        </div>
      </section>

      <section id="features" className="features">
        <div className="feature-card">
          <h3>📦 Inventory Tracking</h3>
          <p>
            Manage thousands of products with instant search and barcode
            scanning.
          </p>
        </div>
        <div className="feature-card">
          <h3>🧾 Billing Made Easy</h3>
          <p>Generate bills in seconds and share via SMS or WhatsApp.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Sales Reports</h3>
          <p>Analyze your daily, weekly, and monthly sales instantly.</p>
        </div>
      </section>

      <footer>
        <p>© 2025 AgroBill. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
