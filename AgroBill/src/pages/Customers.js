import React, { useState } from "react";

function Customers() {
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([
    { id: 1, name: "Ramesh Patel", phone: "9876543210", balance: 1200 },
    { id: 2, name: "Sunita Sharma", phone: "9123456789", balance: 0 },
    { id: 3, name: "Kishore Singh", phone: "9988776655", balance: 450 },
  ]);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div className="customers-page">
      <h2>👥 Customers</h2>

      {/* Search */}
      <div className="customer-search">
        <input
          type="text"
          placeholder="🔍 Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Customers Table */}
      <div className="customers-table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Balance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((c, index) => (
                <tr key={c.id}>
                  <td>{index + 1}</td>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>
                    {c.balance > 0 ? (
                      <span className="due">₹{c.balance}</span>
                    ) : (
                      <span className="clear">Clear</span>
                    )}
                  </td>
                  <td>
                    <button className="view-btn">View</button>
                    <button className="edit-btn">Edit</button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
