// @ts-ignore
import "./style.css";
import FsNav from "../FsNavigation";
import Footer from "../footer";
import { Link } from "react-router-dom";

const upcomingEvents = [
  {
    month: "Sep",
    day: "29",
    title: "What Makes a Great Mentor",
    location: "Egan Center Room 206",
    time: "5:00 PM",
  },
  {
    month: "Oct",
    day: "04",
    title: "Footsteps for Ghana Fundraiser",
    location: "CSC Outdoor Space",
    time: "TBD",
  },
  {
    month: "Oct",
    day: "TBD",
    title: "STEM Exploration Day",
    location: "Fenway High School",
    time: "TBD",
  },
];

export default function Home() {
  return (
    <div className="fs-home">
      {/* for application etc. announements */}
      {/* <div id="vital-announcement">
        <h3 >
          Applications for mentors and mentees still open until October 18th!
        </h3>
      </div> */}

      <FsNav />

      <div className="home-bg">
        <div className="home-header-wrap ">
          <img
            src="/pics/home-bg-img.png"
            alt="Home header background"
            className="home-header-img"
          />
          {/* <img
            src="/pics/footsteps-graphic.png"
            alt="Home header footsteps"
            className="home-header-footsteps-img"
          /> */}
          <svg
            className="home-header-footsteps-img"
            version="1.0"
            xmlns="http://www.w3.org/2000/svg"
            width="600.000000pt"
            height="322.000000pt"
            viewBox="0 0 600.000000 322.000000"
            preserveAspectRatio="xMidYMid meet"
          >
            {" "}
            <g
              transform="translate(0.000000,322.000000) scale(0.100000,-0.100000)"
              stroke="none"
            >
              {" "}
              <path d="M1895 3040 c-11 -4 -43 -10 -72 -14 -28 -4 -64 -13 -80 -21 -15 -8 -34 -15 -41 -15 -7 0 -28 -10 -46 -22 l-34 -23 16 -30 c21 -37 42 -60 42 -46 0 6 6 11 13 11 7 0 31 9 52 20 22 11 57 23 78 27 20 3 40 10 43 14 3 5 42 9 88 9 l83 0 12 41 c7 23 9 44 6 47 -10 10 -136 11 -160 2z" />{" "}
              <path d="M2166 2979 c-19 -46 -15 -59 20 -59 13 0 24 -4 24 -9 0 -5 11 -12 25 -15 45 -11 180 -80 200 -102 5 -6 25 -20 42 -30 l33 -18 29 34 c27 32 28 36 14 53 -9 9 -20 17 -25 17 -5 0 -30 16 -55 35 -25 19 -51 35 -58 35 -7 0 -18 6 -24 14 -7 8 -26 18 -42 21 -16 4 -29 10 -29 15 0 4 -23 13 -50 20 -28 7 -53 16 -56 21 -12 20 -33 7 -48 -32z" />{" "}
              <path d="M1453 2814 c-29 -30 -53 -57 -53 -60 0 -4 -11 -20 -25 -38 -39 -48 -46 -60 -91 -144 -27 -51 -20 -66 37 -77 33 -6 35 -4 59 47 14 29 27 55 30 58 3 3 18 24 33 47 15 23 52 68 82 99 l56 56 -24 32 c-14 17 -31 32 -38 33 -8 1 -38 -23 -66 -53z" />{" "}
              <path d="M2627 2705 l-28 -35 40 -40 39 -40 -39 0 c-21 0 -39 -4 -39 -9 0 -4 15 -25 34 -45 34 -35 36 -36 110 -36 l74 0 7 65 c9 81 1 125 -26 149 -26 21 -37 13 -41 -34 l-3 -34 -46 47 c-26 26 -48 47 -50 47 -2 0 -17 -16 -32 -35z" />{" "}
              <path d="M3079 2647 c-14 -7 -38 -23 -52 -37 -35 -33 -37 -102 -4 -146 51 -69 82 -87 110 -64 7 6 39 31 72 56 70 53 80 67 60 84 -8 7 -15 18 -15 24 -1 18 -45 63 -78 80 -36 18 -57 19 -93 3z" />{" "}
              <path d="M3260 2405 c-68 -48 -81 -59 -91 -77 -16 -31 17 -131 66 -197 25 -33 139 -141 150 -141 7 0 18 -7 25 -15 29 -35 130 -4 130 40 0 8 5 15 11 15 7 0 9 11 6 28 -21 102 -29 134 -42 159 -8 15 -15 31 -15 35 0 8 -35 60 -65 99 -28 35 -95 79 -120 79 -11 -1 -36 -12 -55 -25z" />{" "}
              <path d="M1210 2381 c0 -11 -4 -22 -9 -25 -9 -6 -36 -145 -30 -150 2 -2 21 -6 42 -10 34 -6 38 -5 48 21 8 21 39 147 39 160 0 3 -73 23 -82 23 -5 0 -8 -9 -8 -19z" />{" "}
              <path d="M5229 2354 c-51 -12 -110 -42 -122 -61 -4 -7 -14 -13 -21 -13 -19 0 -111 -106 -136 -155 -31 -62 -27 -91 22 -133 23 -20 48 -45 57 -54 33 -38 113 -6 189 76 15 16 34 36 43 45 16 17 45 68 75 134 48 107 -5 188 -107 161z" />{" "}
              <path d="M1369 2168 c-24 -17 -52 -42 -62 -55 -10 -13 -26 -31 -35 -40 -21 -21 -71 -108 -77 -133 0 -3 -4 -14 -7 -25 -4 -11 -9 -45 -12 -75 -6 -54 -6 -55 26 -74 95 -54 128 -67 148 -61 31 10 84 69 115 128 26 50 65 195 65 244 0 52 -55 122 -96 123 -12 0 -41 -14 -65 -32z" />{" "}
              <path d="M5676 2151 c-3 -4 -28 -11 -55 -15 -27 -4 -51 -10 -53 -14 -2 -4 -25 -18 -53 -32 -27 -13 -76 -51 -107 -83 -65 -66 -74 -104 -38 -150 11 -14 20 -28 20 -33 0 -4 16 -22 35 -41 25 -24 41 -33 53 -28 9 4 39 13 67 21 27 7 51 18 53 24 2 5 9 10 15 10 30 1 177 164 177 197 0 7 5 13 10 13 6 0 10 18 10 40 0 22 -4 40 -10 40 -5 0 -10 6 -10 14 0 29 -100 61 -114 37z" />{" "}
              <path d="M3010 2133 c-8 -3 -30 -19 -47 -36 -27 -25 -33 -38 -33 -73 0 -55 45 -144 72 -144 11 0 55 17 99 38 76 36 79 38 79 72 0 39 -31 105 -63 133 -19 16 -74 22 -107 10z" />{" "}
              <path d="M760 1953 c-55 -57 -119 -168 -120 -210 0 -12 -4 -25 -10 -28 -5 -3 -10 -35 -10 -71 0 -84 16 -110 75 -119 25 -3 47 -10 50 -16 11 -17 74 -10 95 11 11 11 20 24 20 30 0 5 6 13 13 17 36 22 71 188 63 297 -8 100 -28 126 -96 125 -38 -1 -51 -6 -80 -36z" />{" "}
              <path d="M4839 1967 c-36 -27 -89 -110 -89 -137 0 -41 57 -112 98 -122 46 -12 93 5 123 45 26 35 49 75 49 86 0 18 -137 141 -156 141 -5 0 -16 -6 -25 -13z" />{" "}
              <path d="M3170 1870 c0 -5 -6 -10 -12 -10 -7 0 -38 -13 -68 -28 l-55 -28 1 -65 c1 -45 8 -77 23 -104 12 -22 21 -45 21 -52 0 -7 4 -13 8 -13 5 0 14 -11 20 -24 30 -66 141 -156 193 -156 21 0 40 10 61 31 30 30 31 31 25 112 -9 126 -43 209 -121 294 -33 35 -57 53 -72 53 -13 0 -24 -4 -24 -10z" />{" "}
              <path d="M5240 1871 c0 -5 -13 -12 -28 -16 -16 -3 -45 -19 -65 -36 -34 -28 -37 -34 -37 -85 0 -39 4 -56 15 -60 8 -4 15 -11 15 -18 0 -15 57 -46 86 -46 37 0 154 69 154 91 0 14 -62 106 -98 147 -29 32 -42 40 -42 23z" />{" "}
              <path d="M1096 1688 c-29 -41 -56 -102 -56 -129 0 -16 13 -39 35 -62 33 -34 41 -37 91 -37 51 0 58 3 90 36 19 20 34 43 34 51 0 7 7 25 16 38 19 29 8 49 -31 59 -14 4 -25 11 -25 16 0 6 -6 10 -13 10 -7 0 -29 9 -50 20 -48 26 -70 25 -91 -2z" />{" "}
              <path d="M3610 1615 c-7 -8 -18 -15 -26 -15 -7 0 -15 -4 -19 -9 -6 -10 14 -61 24 -61 3 0 20 -23 36 -50 36 -61 65 -72 100 -39 29 28 31 39 8 60 -22 20 -40 43 -73 92 -28 41 -32 43 -50 22z" />{" "}
              <path d="M4815 1559 c-72 -10 -105 -24 -105 -43 0 -7 -7 -16 -15 -20 -8 -3 -15 -12 -15 -21 0 -13 7 -15 35 -9 43 8 44 -3 5 -41 -16 -16 -30 -32 -30 -37 0 -4 14 -22 31 -39 l32 -32 47 53 48 54 7 -42 c4 -23 11 -42 15 -42 20 0 50 60 50 100 0 55 -20 130 -34 129 -6 -1 -38 -5 -71 -10z" />{" "}
              <path d="M595 1454 c-8 -9 -15 -17 -15 -18 0 -2 -5 -27 -10 -57 -14 -75 0 -112 56 -145 35 -20 53 -25 80 -21 39 7 84 47 84 76 0 9 5 22 11 28 5 5 9 30 7 54 l-3 44 -65 21 c-99 32 -127 36 -145 18z" />{" "}
              <path d="M3791 1354 l-32 -36 24 -21 c24 -22 72 -61 117 -96 48 -36 159 -91 198 -97 l40 -6 4 40 c4 50 1 62 -18 62 -42 0 -176 80 -251 149 -47 44 -49 44 -82 5z" />{" "}
              <path d="M4574 1295 c-4 -8 -13 -15 -20 -15 -8 0 -17 -6 -20 -14 -3 -8 -17 -17 -32 -21 -15 -4 -34 -12 -42 -19 -19 -17 -101 -42 -162 -51 l-48 -7 0 -45 0 -45 53 5 c82 7 177 36 227 68 8 5 26 15 40 21 14 7 29 18 33 25 4 7 14 13 22 13 8 0 19 8 24 18 8 14 4 26 -17 50 -30 35 -49 40 -58 17z" />{" "}
              <path d="M940 1094 c-25 -20 -47 -40 -48 -45 -2 -6 -16 -23 -30 -39 -15 -16 -37 -49 -48 -72 -26 -52 -57 -181 -50 -206 6 -18 141 -92 169 -92 20 0 107 85 107 105 0 7 6 18 14 24 8 7 17 27 20 46 4 18 12 35 18 37 7 3 13 44 16 114 4 106 4 110 -21 137 -38 40 -88 37 -147 -9z" />{" "}
              <path d="M366 900 c-47 -41 -101 -125 -117 -180 -7 -25 -16 -49 -21 -55 -4 -5 -8 -43 -8 -85 0 -93 9 -104 116 -125 86 -18 87 -17 132 49 76 112 96 336 37 400 -35 38 -93 36 -139 -4z" />{" "}
              <path d="M670 593 c-32 -51 -40 -117 -17 -145 25 -31 76 -58 109 -58 47 0 87 31 114 87 29 60 31 90 4 98 -11 3 -20 11 -20 16 0 5 -6 9 -13 9 -7 0 -29 9 -50 20 -20 11 -51 20 -67 20 -25 0 -35 -8 -60 -47z" />{" "}
              <path d="M193 398 c-6 -7 -16 -41 -23 -75 -11 -55 -11 -65 6 -100 16 -31 29 -41 71 -57 44 -15 56 -16 80 -6 42 19 63 53 74 122 9 58 9 63 -12 79 -12 9 -56 24 -98 33 -91 19 -86 19 -98 4z" />{" "}
            </g>{" "}
          </svg>
          <div className="home-title-block">
            <p className="home-brand">Footsteps</p>
            <h1 className="home-title">
              <span>STEM</span>
              <span>MENTORS</span>
              <span>FOR YOU</span>
            </h1>
          </div>
        </div>

        <div className="parent-org">
          <div className="parent-org-inner">
            <p>Check out our parent organization,</p>

            <a
              className="insp-link"
              href="https://www.inspirecuriosity.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspire Curiosity!
            </a>
            <svg
              className="star"
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9 4L11.5 9.5L17 12L11.5 14.5L9 20L6.5 14.5L1 12L6.5 9.5L9 4ZM9 8.83L8 11L5.83 12L8 13L9 15.17L10 13L12.17 12L10 11L9 8.83ZM19 9L17.74 6.26L15 5L17.74 3.75L19 1L20.25 3.75L23 5L20.25 6.26L19 9ZM19 23L17.74 20.26L15 19L17.74 17.75L19 15L20.25 17.75L23 19L20.25 20.26L19 23Z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="welcome-bg">
        <div className="fs-description">
          <div className="fs-description-deco">
            <svg
              className="beaker"
              width="143"
              height="143"
              viewBox="0 0 143 143"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M122.384 105.641L89.375 65.5417V29.7917H95.3333C98.6104 29.7917 101.292 27.1104 101.292 23.8333C101.292 20.5563 98.6104 17.875 95.3333 17.875H47.6667C44.3896 17.875 41.7083 20.5563 41.7083 23.8333C41.7083 27.1104 44.3896 29.7917 47.6667 29.7917H53.625V65.5417L20.6158 105.641C18.7092 107.965 17.875 110.587 17.875 113.208C17.9346 119.345 22.7608 125.125 29.7917 125.125H113.208C120.299 125.125 125.125 119.345 125.125 113.208C125.125 110.587 124.291 107.965 122.384 105.641Z"
                fill="black"
              />
            </svg>
          </div>
          <div className="fs-description-content">
            <h2 className="fs-mission-title">Welcome to Footsteps NEU!</h2>
            <div className="fs-mission-body">
              <p className="fs-mission-description">
                We are a{" "}
                <span className="bold">
                  Northeastern University Organization
                </span>{" "}
                supported by{" "}
                <a
                  href="https://www.inspirecuriosity.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="desc-insp-link"
                >
                  Inspire Curiosity
                </a>{" "}
                dedicated to mentoring, inspiring, and growing the interest for
                STEM careers for primary and secondary students.
              </p>
              <p className="fs-mission-description">
                {" "}
                Whether you're here to mentor or to be mentored, there's a place
                for you at Footsteps. Take a look at our Mentorship page to see
                how to get involved, and don't forget to check our Events page
                for what's coming up!
              </p>

              <div className="fs-mission-sign">
                <p className="sign-label">With love,</p>
                <p className="sign-name">the footsteps team &lt;3</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="events-bg">
        <div className="page-container events-layout">
          <div className="events-image-side">
            <img
              src="/pics/club-fair.jpeg"
              alt="Footsteps events"
              className="events-img"
            />
            <div className="events-image-deco">
              <svg
                viewBox="0 0 200 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <path
                    id="mini-footprint"
                    d="M6 1C8 1 9.5 3 9.5 6C9.5 9 8 11 6 11C4 11 2.5 9 2.5 6C2.5 3 4 1 6 1Z
                 M6 13C9 13 11 16 11 20C11 24 9 27 6 27C3 27 1 24 1 20C1 16 3 13 6 13Z"
                  />
                </defs>
                <use
                  href="#mini-footprint"
                  x="10"
                  y="26"
                  fill="var(--dark-teal)"
                  opacity="0.5"
                  transform="rotate(-8 16 40)"
                />
                <use
                  href="#mini-footprint"
                  x="40"
                  y="10"
                  fill="var(--accent-pink)"
                  opacity="0.55"
                  transform="rotate(10 46 24) scale(-1,1) translate(-92,0)"
                />
                <use
                  href="#mini-footprint"
                  x="70"
                  y="26"
                  fill="var(--dark-teal)"
                  opacity="0.6"
                  transform="rotate(-8 76 40)"
                />
                <use
                  href="#mini-footprint"
                  x="100"
                  y="10"
                  fill="var(--accent-pink)"
                  opacity="0.65"
                  transform="rotate(10 106 24) scale(-1,1) translate(-212,0)"
                />
                <use
                  href="#mini-footprint"
                  x="130"
                  y="26"
                  fill="var(--dark-teal)"
                  opacity="0.7"
                  transform="rotate(-8 136 40)"
                />
                <use
                  href="#mini-footprint"
                  x="160"
                  y="10"
                  fill="var(--accent-pink)"
                  opacity="0.75"
                  transform="rotate(10 166 24) scale(-1,1) translate(-332,0)"
                />
              </svg>
            </div>
          </div>

          <div className="events-section">
            <div className="events-header">
              <h2 className="events-title">Upcoming Events</h2>
              <p className="events-subtitle">
                Don't miss out on our upcoming events!
              </p>
            </div>

            <ul className="events-list">
              {upcomingEvents.map((event, i) => (
                <li key={i} className="event-item">
                  <div className="event-date">
                    <span className="event-month">{event.month}</span>
                    <span className="event-day">{event.day}</span>
                  </div>
                  <div className="event-info">
                    <h3 className="event-name">{event.title}</h3>
                    <div className="event-meta">
                      <span className="event-location">{event.location}</span>
                      <span className="event-dot">·</span>
                      <span className="event-time">{event.time}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="events-cta">
              <Link to="/events" className="events-btn">
                View All Events
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
