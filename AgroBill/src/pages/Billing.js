import React, { useState } from "react";
import "../Dashboard.css";

const Billing = () => {
  const [products] = useState([
    { id: 1, name: "Urea Fertilizer", price: 500 },
    { id: 2, name: "Seeds Packet", price: 200 },
    { id: 3, name: "Pesticide Spray", price: 750 },
  ]);

  const [search, setSearch] = useState("");
  const [billItems, setBillItems] = useState([]);

  const addToBill = (product) => {
    const existing = billItems.find((item) => item.id === product.id);
    if (existing) {
      setBillItems(
        billItems.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setBillItems([...billItems, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    setBillItems(
      billItems.map((item) =>
        item.id === id ? { ...item, qty: Number(qty) } : item
      )
    );
  };

  const removeItem = (id) => {
    setBillItems(billItems.filter((item) => item.id !== id));
  };

  const clearBill = () => {
    setBillItems([]);
  };

  const totalAmount = billItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="page billing-page">
      <h2>Billing</h2>

      {/* Search + Product List */}
      <div className="billing-search">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="product-list">
          {products
            .filter((p) =>
              p.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => addToBill(product)}
              >
                <p>{product.name}</p>
                <span>₹{product.price}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Bill Table */}
      <div className="bill-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {billItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => updateQty(item.id, e.target.value)}
                  />
                </td>
                <td>₹{item.price}</td>
                <td>₹{item.price * item.qty}</td>
                <td>
                  <button onClick={() => removeItem(item.id)}>❌</button>
                </td>
              </tr>
            ))}
            {billItems.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No items added
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Bill Footer */}
      <div className="bill-footer">
        <h3>Grand Total: ₹{totalAmount}</h3>
        <div className="bill-actions">
          <button onClick={clearBill}>Clear Bill</button>
          <button disabled={billItems.length === 0}>Save Bill</button>
        </div>
      </div>
    </div>
  );
};

export default Billing;
