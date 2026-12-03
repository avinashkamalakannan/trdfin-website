import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logoImg} alt="TRDFIN Logo" className="logo-img" />
        </Link>
        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/industry" onClick={closeMenu}>Industry</NavLink>
          <NavLink to="/marketplace" onClick={closeMenu}>Marketplace</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/careers" onClick={closeMenu}>Careers</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          
          <div className="navbar-mobile-footer">
            <Link to="/privacy" onClick={closeMenu}>Privacy Policy</Link>
            <Link to="/terms" onClick={closeMenu}>Terms & Conditions</Link>
          </div>
        </div>
        <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
