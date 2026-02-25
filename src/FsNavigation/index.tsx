import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const FsNav = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img
            src="/pics/footstepsLOGO-removebg-preview.png"
            alt="Home"
            className="nav-icon"
          />
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/members" className="nav-link">
          MEMBERS
        </Link>
        <Link to="/about" className="nav-link">
          ABOUT
        </Link>
        <Link to="/events" className="nav-link">
          EVENTS
        </Link>
      </div>

      <div className="navbar-cta">
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
};

export default FsNav;