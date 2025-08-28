import { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Shop Owner",
    email: "owner@example.com",
    password: "",
  });

  const [shop, setShop] = useState({
    shopName: "AgroBill Store",
    address: "Main Road, City",
    phone: "9876543210",
  });

  const [prefs, setPrefs] = useState({
    darkMode: false,
    sendNotifications: true,
    autoPrint: false,
  });

  function handleProfileChange(field, value) {
    setProfile({ ...profile, [field]: value });
  }

  function handleShopChange(field, value) {
    setShop({ ...shop, [field]: value });
  }

  function handlePrefsChange(field) {
    setPrefs({ ...prefs, [field]: !prefs[field] });
  }

  function handleSave() {
    alert("✅ Settings saved successfully!");
  }

  return (
    <div className="settings-page">
      <h2 className="settings-title">⚙️ Settings</h2>

      {/* Profile Section */}
      <div className="settings-card">
        <h3>👤 Profile</h3>
        <label>Name</label>
        <input
          type="text"
          value={profile.name}
          onChange={(e) => handleProfileChange("name", e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={profile.email}
          onChange={(e) => handleProfileChange("email", e.target.value)}
        />

        <label>New Password</label>
        <input
          type="password"
          value={profile.password}
          onChange={(e) => handleProfileChange("password", e.target.value)}
        />
      </div>

      {/* Shop Details */}
      <div className="settings-card">
        <h3>🏪 Shop Details</h3>
        <label>Shop Name</label>
        <input
          type="text"
          value={shop.shopName}
          onChange={(e) => handleShopChange("shopName", e.target.value)}
        />

        <label>Address</label>
        <input
          type="text"
          value={shop.address}
          onChange={(e) => handleShopChange("address", e.target.value)}
        />

        <label>Phone</label>
        <input
          type="text"
          value={shop.phone}
          onChange={(e) => handleShopChange("phone", e.target.value)}
        />
      </div>

      {/* Preferences */}
      <div className="settings-card">
        <h3>⚡ Preferences</h3>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={prefs.darkMode}
            onChange={() => handlePrefsChange("darkMode")}
          />
          Enable Dark Mode
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={prefs.sendNotifications}
            onChange={() => handlePrefsChange("sendNotifications")}
          />
          Receive Notifications
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={prefs.autoPrint}
            onChange={() => handlePrefsChange("autoPrint")}
          />
          Auto Print Bills
        </label>
      </div>

      <button onClick={handleSave} className="save-btn">
        💾 Save Settings
      </button>
    </div>
  );
}
