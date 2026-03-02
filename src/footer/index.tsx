import { Link } from "react-router-dom";
import "./styles.css";


export default function Footer() {

  return (
    <footer className="fs-footer">
      <div className="page-container">
        {/* Contact */}
        <div className="footer-inner">
          <div className="footer-contact">
            <h3>CONTACT US</h3>
            <div className="footer-links">
              <a className="footer-link" href="mailto:robie.ma@northeastern.edu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                robie.ma@gmail.com
              </a>
              <a
                className="footer-link"
                href="https://instagram.com/footstepsNEU"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
                @footstepsNEU
              </a>
            </div>
          </div>
          <div className="footer-mailing">
            <h3>Join Our Mailing List!</h3>
            <p>Sign up to get updates on events, applications, and more!</p>
            <div className="footer-form">
              <input
                className="footer-input"
                type="email"
                placeholder="your@email.com"
              />
              <button className="footer-submit">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}