// src/Home.js
import React from "react";
import { FaBoxOpen, FaReceipt, FaUsers, FaChartBar } from "react-icons/fa";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to AgroBill</h1>
      <p className="home-subtitle">Your Ultimate Agricultural Billing & Inventory System</p>

      <div className="features-grid">
        <div className="feature-card">Inventory Management</div>
        <div className="feature-card">Billing & Invoicing</div>
        <div className="feature-card">Customer History</div>
        <div className="feature-card">Quotation Estimation</div>
        <div className="feature-card">Stock Alerts</div>
        <div className="feature-card">Offline Access</div>
      </div>

      <div className="quick-access">
        <button className="quick-btn">
          <FaBoxOpen className="icon" /> Go to Inventory
        </button>
        <button className="quick-btn">
          <FaReceipt className="icon" /> Create Bill
        </button>
        <button className="quick-btn">
          <FaUsers className="icon" /> Customers
        </button>
        <button className="quick-btn">
          <FaChartBar className="icon" /> Reports
        </button>
      </div>
    </div>
  );
};

export default Home;