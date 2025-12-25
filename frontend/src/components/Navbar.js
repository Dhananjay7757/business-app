import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <FaLeaf className="nav-icon" />
          <span>VegBiz India</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/prices" className="nav-link" onClick={closeMenu}>
              Price Comparison
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/transport" className="nav-link" onClick={closeMenu}>
              Transport Calculator
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/states" className="nav-link" onClick={closeMenu}>
              States Overview
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
