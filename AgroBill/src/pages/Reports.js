import React, { useState } from "react";

function Reports() {
  const [reportType, setReportType] = useState("sales");

  // Dummy Data
  const salesData = [
    { date: "2025-08-01", total: 1500, bills: 5 },
    { date: "2025-08-02", total: 2300, bills: 8 },
    { date: "2025-08-03", total: 1800, bills: 6 },
  ];

  const productData = [
    { name: "Fertilizer A", sold: 40 },
    { name: "Pesticide B", sold: 25 },
    { name: "Seeds Pack C", sold: 60 },
  ];

  const customerData = [
    { name: "Ramesh Patel", purchases: 12, spent: 5000 },
    { name: "Sunita Sharma", purchases: 8, spent: 3200 },
    { name: "Kishore Singh", purchases: 5, spent: 2100 },
  ];

  return (
    <div className="reports-page">
      <h2>📊 Reports</h2>

      {/* Report Type Selector */}
      <div className="report-toggle">
        <button
          className={reportType === "sales" ? "active" : ""}
          onClick={() => setReportType("sales")}
        >
          Sales Report
        </button>
        <button
          className={reportType === "products" ? "active" : ""}
          onClick={() => setReportType("products")}
        >
          Product Report
        </button>
        <button
          className={reportType === "customers" ? "active" : ""}
          onClick={() => setReportType("customers")}
        >
          Customer Report
        </button>
      </div>

      {/* Sales Report */}
      {reportType === "sales" && (
        <div className="report-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Total Sales</th>
                <th>No. of Bills</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((s, i) => (
                <tr key={i}>
                  <td>{s.date}</td>
                  <td>₹{s.total}</td>
                  <td>{s.bills}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Report */}
      {reportType === "products" && (
        <div className="report-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Units Sold</th>
              </tr>
            </thead>
            <tbody>
              {productData.map((p, i) => (
                <tr key={i}>
                  <td>{p.name}</td>
                  <td>{p.sold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Customer Report */}
      {reportType === "customers" && (
        <div className="report-table">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Purchases</th>
                <th>Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {customerData.map((c, i) => (
                <tr key={i}>
                  <td>{c.name}</td>
                  <td>{c.purchases}</td>
                  <td>₹{c.spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Reports;
