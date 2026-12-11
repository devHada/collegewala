import React from "react";

import { Link, NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="ft">
      <img
        className="footer-brand"
        src="/collegewalle-logo-white.svg"
        alt="CollegeWalle"
      />

      <p>Find, compare and apply to colleges across India and abroad.</p>
      <nav className="ft-links">
        <Link to="/about">About</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/cookies">Cookies</Link>
      </nav>
      <small>
        &copy; {new Date().getFullYear()} CollegeWalle | University data:
        Hipolabs public API
      </small>
    </footer>
  );
}
