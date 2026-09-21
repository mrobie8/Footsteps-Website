import FsNav from "../FsNavigation"
import Footer from "../footer";
// @ts-ignore
import './style.css';

const eboardMembers = [
  {
    name: "Monica Karori",
    role: "President",
    major: "Behavioral Neuroscience",
    funFact: "I share a birthday with my brother but we’re 4 years apart ",
    image: "pics/eboard pics/monica.jpg",
    isMentor: true,
  },
  {
    name: "Jennifer Lopez Velazquez",
    role: "Treasurer",
    major: "Behavioral Neuroscience",
    funFact: "I’ve been skydiving!",
    image: "pics/eboard pics/jenny.jpg",
    isMentor: true,
  },
  {
    name: "Adjoua Kirton",
    role: "Events Coordinator",
    major: "Behavioral Neuroscience",
    funFact: "I can juggle",
    image: "/pics/eboard pics/adjoua.jpg",
    isMentor: true,
  },
  {
    name: "Anuragh Mangar ",
    role: "Outreach Coordinator",
    major: "Biology",
    funFact: "I love to solo travel so if you have any recommendations lmk!",
    image: "/pics/eboard pics/anu.jpeg",
    isMentor: true,
  },
  {
    name: "Emma Shao",
    role: "Social Media Manager",
    major: "Health Science",
    funFact: "I have an obsession with the NYT and LinkedIn games",
    image: "/pics/eboard pics/emma.jpeg",
    isMentor: true,
  },
  {
    name: "Maya Robie",
    role: "Website Coordinator",
    major: "Computer Science",
    funFact: "JFK went to my high school",
    image: "/pics/eboard pics/maya.jpg",
    isMentor: true,
  },
];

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
      <FsNav />

      {/* <div className="fs-about-title">About Us</div> */}
      <div className="fs-mission">
        <div className="mission-card page-container">
          {/* add images here */}
          <div className="mission-card-deco">
            <svg
              width="143"
              height="144"
              viewBox="0 0 185 186"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M129.776 45.4595L75.9395 70.0694C73.3358 71.2598 71.2478 73.3482 70.0576 75.9523L45.4518 129.798C42.6134 136.009 49.0101 142.411 55.224 139.572L109.06 114.962C111.664 113.771 113.752 111.683 114.942 109.079L139.548 55.2333C142.387 49.0184 135.99 42.6206 129.776 45.4595ZM100.922 100.939C96.2709 105.591 88.7291 105.591 84.078 100.939C79.4269 96.2871 79.4269 88.7441 84.078 84.0922C88.7291 79.4403 96.2709 79.4403 100.922 84.0922C105.573 88.7441 105.573 96.2871 100.922 100.939ZM92.5 0C41.4124 0 0 41.4194 0 92.5156C0 143.612 41.4124 185.031 92.5 185.031C143.588 185.031 185 143.612 185 92.5156C185 41.4194 143.588 0 92.5 0ZM92.5 167.125C51.3673 167.125 17.9032 133.655 17.9032 92.5156C17.9032 51.376 51.3673 17.9062 92.5 17.9062C133.633 17.9062 167.097 51.376 167.097 92.5156C167.097 133.655 133.633 167.125 92.5 167.125Z"
                fill="black"
              />
            </svg>
          </div>

          <div className="mission-content">
            <h2 className="our-mission">Our Mission</h2>
            <div className="mission-body">
              <p className="mission-description">
                Through Footsteps, we hope to bring the resources and support
                necessary to enrich the academic and personal pursuits of high
                schoolers in the Greater Boston area. Through our one-on-one
                mentorship, workshops, campus experiences, and career
                exploration, Footsteps will aim to help students feel supported
                and confident.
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
            <svg
              className="eboard-squiggle"
              viewBox="0 0 200 12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,6 C20,0 40,12 60,6 C80,0 100,12 120,6 C140,0 160,12 180,6 C190,3 195,4.5 200,6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* grid */}
          <div className="eboard-grid-wrap">
            <div className="eboard-grid">
              {eboardMembers.map((member, i) => (
                <div key={i} className="eboard-card">
                  {member.isMentor && (
                    <div className="mentor-badge" title="Also a mentor">
                      {star}
                    </div>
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

      {/* School Partnerships */}
      <div className="partners-bg">
        <div className="page-container">
          <div className="partners-header">
            <h2 className="partners-title">Our School Partners</h2>
            <svg
              className="eboard-squiggle"
              viewBox="0 0 200 12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,6 C20,0 40,12 60,6 C80,0 100,12 120,6 C140,0 160,12 180,6 C190,3 195,4.5 200,6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="partners-grid">
            <div className="partner-card">
              <img
                src="/pics/boston-latin.png"
                alt="Boston Latin Academy"
                className="partner-logo"
              />
            </div>
            <div className="partner-card">
              <img
                src="/pics/fenway.jpg"
                alt="Fenway High School"
                className="partner-logo"
              />
            </div>
            <div className="partner-card">
              <img
                src="/pics/John.png"
                alt="John D. O'Bryant School"
                className="partner-logo"
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}