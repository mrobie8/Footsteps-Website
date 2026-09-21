
import React from 'react';
import { Link } from 'react-router-dom';
// @ts-ignore
import './style.css';

const FsNav = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <Link
            to="/"
            className="navbar-brand-link"
            onClick={() => window.scrollTo(0, 0)}
          >
            <img
              src="/pics/footstepsLOGO-removebg-preview.png"
              alt="Home"
              className="nav-icon"
            />
            <span className="navbar-brand-name">FOOTSTEPS</span>
          </Link>
        </div>

        <div className="navbar-links">
          <Link
            to="/home"
            className="nav-link"
            onClick={() => window.scrollTo(0, 0)}
          >
            HOME
          </Link>
          <Link
            to="/about"
            className="nav-link"
            onClick={() => window.scrollTo(0, 0)}
          >
            ABOUT US
          </Link>
          <Link
            to="/mentorship"
            className="nav-link"
            onClick={() => window.scrollTo(0, 0)}
          >
            MENTORSHIP
          </Link>
          <Link
            to="/events"
            className="nav-link"
            onClick={() => window.scrollTo(0, 0)}
          >
            EVENTS
          </Link>
        </div>

        <div className="navbar-cta">
          <button
            className="joinus-btn"
            onClick={() =>
              window.open(
                "https://eepurl.com/jD-jm6",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            Join Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default FsNav;