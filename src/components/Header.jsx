import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <>
      <nav className="app-navbar" style={{ backgroundColor: "#e8f0fe" }}>
        <div className="container app-navbar-inner">
          <Link to="/" className="app-logo">
            UserData
          </Link>

          <div className="app-nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Sign Up
            </NavLink>

            <NavLink
              to="/users"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              View Users
            </NavLink>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
