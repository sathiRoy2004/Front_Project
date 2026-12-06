
import React from "react";
import {
  Dashboard,
  ShoppingBag,
  Inventory,
  People,
  BarChart,
  Settings,
  Logout,
  Store,
} from "@mui/icons-material";

const menuItems = [
  { label: "Dashboard", icon: <Dashboard /> },
  { label: "Orders", icon: <ShoppingBag /> },
  { label: "Products", icon: <Inventory /> },
  { label: "Customers", icon: <People /> },
  { label: "Analytics", icon: <BarChart /> },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Store />
        </div>
        <div>
          <h2>Orderly</h2>
          <span>MANAGEMENT</span>
        </div>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="side-menu">
        {menuItems.map((item, index) => (
          <div
            className={`menu-item ${index === 0 ? "active" : ""}`}
            key={item.label}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <Settings />
          <span>Settings</span>
        </div>
        <div className="menu-item">
          <Logout />
          <span>Logout</span>
        </div>

        <div className="profile">
          <div className="avatar">AD</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
