import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">Foodieland</h1>
      <ul className="nav-links">
        <li>Home</li>
        <li>Recipes</li>
        <li>Blog</li>
        <li>Contact</li>
        <li>About us</li>
      </ul>
      <div className="socials">
        <a href="#">🌐</a>
      </div>
    </nav>
  );
};

export default Navbar;
