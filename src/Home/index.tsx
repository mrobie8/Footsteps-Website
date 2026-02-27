import "./styles.css";
import FsNav from "../FsNavigation"
import { Link } from "react-router-dom";

export default function Home() {

  return (
    <div className="fs-home">
      {/* for application etc. announements */}
      {/* <div id="vital-announcement">
        <h3 >
          Applications for mentors and mentees still open until October 18th!
        </h3>
      </div> */}

      < FsNav />

      <div className="home-bg">
        <img src="/pics/Group 8 (1).png" alt="Home" className="home-header-img" />
        <div className="parent-org">
          <p>Check out our parent organization,</p>

          <a className="insp-link"
            href="https://www.inspirecuriosity.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Inspire Curiosity!
          </a>
          <svg className="star" width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 4L11.5 9.5L17 12L11.5 14.5L9 20L6.5 14.5L1 12L6.5 9.5L9 4ZM9 8.83L8 11L5.83 12L8 13L9 15.17L10 13L12.17 12L10 11L9 8.83ZM19 9L17.74 6.26L15 5L17.74 3.75L19 1L20.25 3.75L23 5L20.25 6.26L19 9ZM19 23L17.74 20.26L15 19L17.74 17.75L19 15L20.25 17.75L23 19L20.25 20.26L19 23Z" />
          </svg>
        </div>
      </div>


      <div className="welcome-bg">
        <div className="fs-description">
          <div className="fs-description-deco">
            <svg className="beaker" width="143" height="143" viewBox="0 0 143 143" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M122.384 105.641L89.375 65.5417V29.7917H95.3333C98.6104 29.7917 101.292 27.1104 101.292 23.8333C101.292 20.5563 98.6104 17.875 95.3333 17.875H47.6667C44.3896 17.875 41.7083 20.5563 41.7083 23.8333C41.7083 27.1104 44.3896 29.7917 47.6667 29.7917H53.625V65.5417L20.6158 105.641C18.7092 107.965 17.875 110.587 17.875 113.208C17.9346 119.345 22.7608 125.125 29.7917 125.125H113.208C120.299 125.125 125.125 119.345 125.125 113.208C125.125 110.587 124.291 107.965 122.384 105.641Z" fill="black"/>
            </svg>
          </div>
          <div className="fs-description-content">
          <h2 className="fs-mission-title">Welcome to Footsteps NEU!</h2>
          <div className="fs-mission-body">
            <p className="fs-mission-description"> 
              We are a <strong>Northeastern University Organization</strong> supported by{" "} 
              <a href="https://www.inspirecuriosity.org/" target="_blank" rel="noopener noreferrer" className="desc-insp-link">Inspire Curiosity</a> 
              {" "}
              dedicated to mentoring, inspiring, and growing the interest for STEM careers for primary and secondary students.</p>
              <p className="fs-mission-description"> Join to be part of our mentors or our mentees! We want to make you feel at home, and we are so happy you are here with us! more info, dates, important updates,
            </p>
          
          
          <div className="fs-mission-sign">
            <p className="sign-label">With love,</p>
            <p className="sign-name">the footsteps team ♡</p>
            
          </div>
          </div>
        </div>
      </div>

      </div>


    </div>
  );
}