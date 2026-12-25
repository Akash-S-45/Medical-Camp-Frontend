import { Link } from "react-router-dom";
import medicampIcon from "../assets/medicamp-icon.png";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img src={medicampIcon} alt="MediCamp Logo" />
        MediCamp
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/camp-details">Camp Details</Link>
        </li>

        <li>
          <Link to="/registration">Registration</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;