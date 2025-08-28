import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#2c3e50", color: "white" }}>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Dashboard</Link>
      <Link to="/inventory" style={{ margin: "10px", color: "white" }}>Inventory</Link>
      <Link to="/billing" style={{ margin: "10px", color: "white" }}>Billing</Link>
    </nav>
  );
}