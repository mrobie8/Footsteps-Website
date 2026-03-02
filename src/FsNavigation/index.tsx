import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const FsNav = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner page-container">
      <div className="navbar-brand">
        <Link to="/" className='navbar-brand-link'>
          <img
            src="/pics/footstepsLOGO-removebg-preview.png"
            alt="Home"
            className="nav-icon"
          />
          <span className="navbar-brand-name">FOOTSTEPS</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/home" className="nav-link">
          HOME
        </Link>
        <Link to="/about" className="nav-link">
          ABOUT US
        </Link>
        <Link to="/members" className="nav-link">
          MENTORSHIP
        </Link>
        <Link to="/events" className="nav-link">
          EVENTS
        </Link>
      </div>

      <div className="navbar-cta">
        <button className="signup-btn">Sign Up</button>
      </div>
      </div>
    </nav>
  );
};

export default FsNav;