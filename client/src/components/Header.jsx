import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="nav">
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <h2>EventBook</h2>
      </Link>

      <nav className="nav-links">
        <Link to="/">Events</Link>
        {isAuthenticated && <Link to="/my-bookings">My Bookings</Link>}
        {!isAuthenticated && <Link to="/login">Login</Link>}
        {!isAuthenticated && <Link to="/signup">Signup</Link>}
        {isAuthenticated && (
          <>
            <span style={{ fontSize: 14, color: "#555" }}>
              Hi, {user?.name || user?.email}
            </span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
