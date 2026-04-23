import React from "react";
import { useState } from "react";
import "./CSS/DashboardLayout.css";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBasket,
  ChevronDown,
  CircleUser,
  ListOrdered,
  Menu,
  X,
  LogOut,
} from "lucide-react";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <>
      <div className="dashboard-outer">
        <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>
          <div className="sidebar-logo">
            <div className="logo-icon">D</div>
            <span>Dashboard</span>
          </div>
          <div className="sidebar-tabs">
            <NavLink to="/dashboard" className="sidebar-tabs-name">
              <LayoutDashboard />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/products" className="sidebar-tabs-name">
              <ShoppingBasket />
              <span>Products</span>
            </NavLink>
            <NavLink to="/orders" className="sidebar-tabs-name">
              <ListOrdered />
              <span>Order</span>
            </NavLink>
            <NavLink to="/users" className="sidebar-tabs-name">
              <CircleUser />
              <span>User</span>
            </NavLink>
          </div>{" "}
          <br /> <br />
          <hr /> <br />
          <div className="sidebar-logout">
            <LogOut /> <span>Logout</span>
          </div>
        </div>
        <div className="main">
          <div className="dashboard-header">
            <div className="dashboard-header-left">
              <button onClick={() => setSidebarOpen(!sidebarOpen)}>
                {sidebarOpen ? <X /> : <Menu />}
              </button>
              <h1>Welcome Back ! Admin</h1>
            </div>
            <div className="dashboard-header-right">
              <div className="dashboard-admin-outer">
                <div className="admin">AD</div>
                <div className="admin-dropdown">
                  <div className="left">
                    <p>Admin</p>
                    <span>Panel</span>
                  </div>
                  <div className="dropdown-icons">
                    <ChevronDown />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="dashboard-content">{children}</div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
