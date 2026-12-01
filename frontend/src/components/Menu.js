
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../api";

const Menu = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Orders", path: "/dashboard/orders" },
    { name: "Holdings", path: "/dashboard/holdings" },
    { name: "Positions", path: "/dashboard/positions" },
    { name: "Funds", path: "/dashboard/funds" },
  ];

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // Local logout still succeeds if the backend is unavailable.
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Get logged-in user
  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch (error) {
    user = {};
  }

  return (
    <div className="menu-container">

      {/* Zerodha Logo */}
      <Link
        to="/dashboard"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            backgroundColor: "#387ed1",
            color: "white",
            fontWeight: "bold",
            padding: "4px 8px",
            borderRadius: "3px",
            fontSize: "18px",
          }}
        >
          Z
        </span>

        <span
          style={{
            color: "#387ed1",
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          ZERODHA
        </span>
      </Link>

      <div className="menus">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                style={{ textDecoration: "none" }}
              >
                <p
                  className={
                    location.pathname === item.path
                      ? "menu selected"
                      : "menu"
                  }
                >
                  {item.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        <div className="profile">
          <div className="avatar">ZU</div>

          <p className="username">
            {user.name || "User"}
          </p>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
