import { useState } from "react";
import { Link } from "react-router-dom";
import medicampIcon from "../assets/medicamp-icon.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [instantClose, setInstantClose] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={medicampIcon} alt="MediCamp Logo" />
        MediCamp
      </div>
      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => {
          setInstantClose(false);
          setMenuOpen(!menuOpen);
        }}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul
        className={`nav-links ${menuOpen ? "open" : ""} ${
          instantClose ? "instant-close" : ""
        }`}
      >
        <li>
          <Link
            to="/"
            onClick={() => {
              setInstantClose(true);
              setMenuOpen(false);
            }}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/camp-details"
            onClick={() => {
              setInstantClose(true);
              setMenuOpen(false);
            }}
          >
            Camp Details
          </Link>
        </li>
        <li>
          <Link
            to="/registration"
            onClick={() => {
              setInstantClose(true);
              setMenuOpen(false);
            }}
          >
            Registration
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            onClick={() => {
              setInstantClose(true);
              setMenuOpen(false);
            }}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
