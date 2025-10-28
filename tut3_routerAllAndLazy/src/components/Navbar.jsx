import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navStyle = ({ isActive }) => ({
    margin: "10px",
    color: isActive ? "teal" : "black",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav style={{ margin: "20px", textAlign: "center" }}>
      <NavLink to="/" style={navStyle}>
        Home
      </NavLink>
      <NavLink to="/posts" style={navStyle}>
        Posts
      </NavLink>
      <NavLink to="/about" style={navStyle}>
        About
      </NavLink>
    </nav>
  );
};

export default Navbar;
