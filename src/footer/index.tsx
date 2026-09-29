// @ts-ignore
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
              <a
                className="footer-link"
                href="mailto:northeasternfootsteps@gmail.com"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 6L12 13L2 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                northeasternfootsteps@gmail.com
              </a>
              <a
                className="footer-link"
                href="https://www.instagram.com/footsteps.northeastern?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
                @footsteps.northeastern
              </a>
              <a
                className="footer-link"
                href="https://nam12.safelinks.protection.outlook.com/?url=https%3A%2F%2Fus16.mailchimp.com%2Fmctx%2Fclicks%3Furl%3Dhttps%253A%252F%252Fjoin.slack.com%252Ft%252Ffootsteps-global%252Fshared_invite%252Fzt-49lmgfo7b-tkoxD8SzBmXUXUb308T8zg%26xid%3Dbcab0880ac%26uid%3D251052815%26iid%3D7714440925%26pool%3Dcts%26v%3D2%26c%3D1790644379%26h%3D153678a168f61f9e80d5660c677eff3ad89fc03fdbe4e47ce7d04034b016a5dc&data=05%7C02%7Crobie.ma%40northeastern.edu%7C48400f7ee9574b7ee13908df1dc6cff0%7Ca8eec281aaa34daeac9b9a398b9215e7%7C0%7C0%7C639262411880842437%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=NUlY6Y5dx29LaH42SkHH6Ie3vPYYfBfxxhpHdS3NKZo%3D&reserved=0"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M38.6667 4C35.7173 4 33.3333 6.384 33.3333 9.33333V22.6667C33.3333 25.616 35.7173 28 38.6667 28C41.616 28 44 25.616 44 22.6667V9.33333C44 6.384 41.616 4 38.6667 4ZM54.6667 17.3333C51.7173 17.3333 49.3333 19.7173 49.3333 22.6667V26.6667C49.3333 27.0203 49.4738 27.3594 49.7239 27.6095C49.9739 27.8595 50.313 28 50.6667 28H54.6667C57.616 28 60 25.616 60 22.6667C60 19.7173 57.616 17.3333 54.6667 17.3333ZM25.3333 36C22.384 36 20 38.384 20 41.3333V54.6667C20 57.616 22.384 60 25.3333 60C28.2827 60 30.6667 57.616 30.6667 54.6667V41.3333C30.6667 38.384 28.2827 36 25.3333 36ZM9.33333 36C6.384 36 4 38.384 4 41.3333C4 44.2827 6.384 46.6667 9.33333 46.6667C12.2827 46.6667 14.6667 44.2827 14.6667 41.3333V37.3333C14.6667 36.9797 14.5262 36.6406 14.2761 36.3905C14.0261 36.1405 13.687 36 13.3333 36H9.33333ZM41.3333 33.3333C38.384 33.3333 36 35.7173 36 38.6667C36 41.616 38.384 44 41.3333 44H54.6667C57.616 44 60 41.616 60 38.6667C60 35.7173 57.616 33.3333 54.6667 33.3333H41.3333ZM37.3333 49.3333C36.9797 49.3333 36.6406 49.4738 36.3905 49.7239C36.1405 49.9739 36 50.313 36 50.6667V54.6667C36 57.616 38.384 60 41.3333 60C44.2827 60 46.6667 57.616 46.6667 54.6667C46.6667 51.7173 44.2827 49.3333 41.3333 49.3333H37.3333ZM9.33333 20C6.384 20 4 22.384 4 25.3333C4 28.2827 6.384 30.6667 9.33333 30.6667H22.6667C25.616 30.6667 28 28.2827 28 25.3333C28 22.384 25.616 20 22.6667 20H9.33333ZM22.6667 4C19.7173 4 17.3333 6.384 17.3333 9.33333C17.3333 12.2827 19.7173 14.6667 22.6667 14.6667H26.6667C27.0203 14.6667 27.3594 14.5262 27.6095 14.2761C27.8595 14.0261 28 13.687 28 13.3333V9.33333C28 6.384 25.616 4 22.6667 4Z"
                    fill="currentColor"
                  />
                </svg>
                Join our Slack
              </a>
            </div>
          </div>
          <div className="footer-mailing">
            <h3>Join Our Mailing List!</h3>
            <p>Sign up to get updates on events, applications, and more</p>

            <form
              className="footer-form"
              action="https://northeastern.us16.list-manage.com/subscribe/post?u=92701394693017196f9f7bf1e&id=7b92728be2&f_id=007cc2e1f0"
              method="post"
              id="mc-embedded-subscribe-form"
              name="mc-embedded-subscribe-form"
              target="_blank"
              noValidate
            >
              <input
                className="footer-input"
                type="email"
                name="EMAIL"
                id="mce-EMAIL"
                placeholder="your@email.com"
                required
              />

              {/* Honeypot field - do not remove, prevents bot signups */}
              <div
                style={{ position: "absolute", left: "-5000px" }}
                aria-hidden="true"
              >
                <input
                  type="text"
                  name="b_92701394693017196f9f7bf1e_7b92728be2"
                  tabIndex={-1}
                  defaultValue=""
                />
              </div>

              <button
                className="footer-submit"
                type="submit"
                id="mc-embedded-subscribe"
                name="subscribe"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}