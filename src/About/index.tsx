import { Link } from "react-router-dom"
import FsNav from "../FsNavigation"
import Footer from "../footer";
import './style.css';

const eboardMembers = [
  {
    name: "Jennifer Lopez Velazquez",
    role: "President",
    major: "B.S. Behavioral Neuroscience",
    funFact: "My favorite element in Neon",
    image: "pics/jenny.png",
    isMentor: true,
  },
  {
    name: "Sarah Jenkins",
    role: "Vice President",
    major: "B.S. Bioengineering '25",
    funFact: "I once built a functioning robot out of Legos and a dream!",
    image: "/pics/jenny.png",
    isMentor: true,
  },
  {
    name: "Elena Rodriguez",
    role: "Treasurer",
    major: "B.S. Mechanical Engineering '25",
    funFact: "I can recite the first 50 digits of pi from memory.",
    image: "/pics/jenny.png",
    isMentor: false,
  },
  {
    name: "Jordan Lee",
    role: "Outreach Chair",
    major: "B.S. Physics '27",
    funFact: "My favorite element is Neon because of its glow!",
    image: "/pics/jenny.png",
    isMentor: true,
  }
]

const star = (
  <svg width="89" height="89" viewBox="0 0 89 89" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="paint0_linear_319_65" x1="80.6566" y1="79.7217" x2="6.25812" y2="9.56743" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FB8463" />
        <stop offset="1" stopColor="#FFD73E" />
      </linearGradient>
    </defs>
    <path d="M40.0169 11.6923C40.4304 10.8548 41.07 10.1497 41.8632 9.65666C42.6565 9.16363 43.5719 8.90234 44.5059 8.90234C45.4399 8.90234 46.3553 9.16363 47.1485 9.65666C47.9418 10.1497 48.5813 10.8548 48.9948 11.6923L57.4554 28.8359L76.3734 31.5838C77.2983 31.7172 78.1673 32.1067 78.8823 32.7084C79.5972 33.3101 80.1295 34.0998 80.4189 34.9883C80.7083 35.8767 80.7432 36.8284 80.5198 37.7358C80.2964 38.6431 79.8235 39.4697 79.1547 40.1222L65.4598 53.4722L68.6916 72.3124C68.8487 73.2329 68.7452 74.179 68.3928 75.0437C68.0404 75.9085 67.4532 76.6574 66.6976 77.2059C65.9419 77.7545 65.0478 78.0807 64.1165 78.1478C63.1851 78.2149 62.2535 78.0202 61.427 77.5857L44.5059 68.6968L27.5848 77.5968C26.7573 78.0323 25.8245 78.2274 24.8919 78.16C23.9593 78.0925 23.0642 77.7653 22.308 77.2152C21.5519 76.6652 20.9649 75.9144 20.6135 75.0479C20.2622 74.1814 20.1606 73.2338 20.3201 72.3124L23.5464 53.4722L9.86263 40.1278C9.19388 39.4757 8.72093 38.6494 8.49724 37.7425C8.27355 36.8356 8.30804 35.8842 8.59681 34.9959C8.88559 34.1076 9.41713 33.3178 10.1313 32.7158C10.8455 32.1138 11.7139 31.7236 12.6383 31.5894L31.5508 28.8415L40.0169 11.6923Z" fill="url(#paint0_linear_319_65)" />
  </svg>
);

export default function About() {

  return (
    <div id="fs-about">
      < FsNav />

      <div className="fs-about-title">About Us</div>

      <div className="fs-mission">
        <div className="mission-card page-container">

          {/* add images here */}

          <div className="mission-content">
            <h2 className="our-mission">Our Mission</h2>
            <div className="mission-body">
              <p className="mission-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* E-Board */}
      <div className="eboard-bg">
        <div className="page-container">
          <div className="eboard-header">
            <h2 className="eboard-title">Meet the E-Board</h2>
            <svg className="eboard-squiggle" viewBox="0 0 200 12" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,6 C20,0 40,12 60,6 C80,0 100,12 120,6 C140,0 160,12 180,6 C190,3 195,4.5 200,6"
                fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          {/* grid */}
          <div className="eboard-grid-wrap">
            <div className="eboard-grid">
              {eboardMembers.map((member, i) => (
                <div key={i} className="eboard-card">
                  {member.isMentor && (
                    <div className="mentor-badge" title="Also a mentor">{star}</div>
                  )}
                  <div className="eboard-photo-wrap">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="eboard-photo"
                    />
                  </div>
                  <div className="eboard-info">
                    <h3 className="eboard-name">{member.name}</h3>
                    <p className="eboard-role">{member.role}</p>
                    <p className="eboard-major">{member.major}</p>
                    <p className="eboard-fun-fact">"{member.funFact}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mentor-legend">
            <span className="mentor-star-icon">{star}</span>
            <span className="mentor-legend-text">= Mentor</span>
          </div>
        </div>
      </div>

      < Footer />

    </div>

  )
}