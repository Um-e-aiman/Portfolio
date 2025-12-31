import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">MyPortfolio</div>

      {/* Menu */}
      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
      <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
      <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
     <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
     <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
     <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

      </ul>

      {/* Hamburger */}
      <div
        className={menuOpen ? "hamburger active" : "hamburger"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
