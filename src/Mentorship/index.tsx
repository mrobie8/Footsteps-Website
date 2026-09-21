import FsNav from "../FsNavigation";
import Footer from "../footer";
// @ts-ignore
import "./style.css";

const mentorExpectations = [
  "Serve as a positive and reliable role model",
  "Check in with your mentee at least twice per month",
  "Maintain consistent communication and notify leadership if you can no longer mentor",
  "Attend mentor trainings and mentorship-related activities",
  "Complete a CORI background check before interacting with mentees",
];

const menteeExpectations = [
  "Show up curious! No prior STEM experience required",
  "Be responsive and stay in touch with your mentor",
  "Attend at least one Footsteps event per semester (STEM Exploration Days, company visits, etc.)",
  "Be open about your goals so your mentor can actually help you reach them",
];

const mentorResources = [
  {
    title: "CORI Background Check",
    description:
      "All mentors must complete a CORI form in person with a valid government-issued photo ID before working with mentees. This is required by Massachusetts law for anyone volunteering with minors.",
  },
  {
    title: "Slack & Zoom",
    description:
      "Mentors and mentees stay connected through Slack for day-to-day communication and Zoom for official monthly check-ins.",
  },
  {
    title: "Mentor Trainings",
    description:
      "Keep an eye on the events page and Slack for upcoming training sessions and mentorship workshops.",
  },
];

const menteeResources = [
  {
    title: "Inspire Curiosity",
    description:
      "Our parent organization offers free online classes and tutoring to help you explore STEM interests outside of Footsteps.",
    link: "https://www.inspirecuriosity.org/",
  },
  {
    title: "Company & Campus Visits",
    description:
      "Mentees get access to organized visits with partner companies like Microsoft and Google, plus campus experiences at Northeastern.",
  },
  {
    title: "1:1 Mentorship",
    description:
      "You'll be paired with a Northeastern undergrad mentor for academic guidance, college and career conversations, and a friendly face in STEM.",
  },
];

export default function Mentorship() {
  return (
    <div id="fs-mentorship">
      <FsNav />

      <div className="fs-mentorship-title">Be Part of the Journey!</div>

      {/* Intro */}
      {/* <div className="fs-mission">
        <div className="mission-card page-container">
          <div className="mission-content">
            <h2 className="our-mission">What Mentorship Looks Like</h2>
            <div className="mission-body">
              <p className="mission-description">
                Footsteps pairs high school students with Northeastern
                undergraduate mentors for one-on-one guidance, academic support,
                and honest conversations about what a career in STEM can
                actually look like, from choosing a major and getting through
                college coursework, to figuring out internships, research, and
                the paths that come after graduation. Mentors and mentees stay
                connected in whatever way works best for them, whether that's
                in-person meetups, Slack, Zoom, or a mix of it all, with
                official check-ins at least once a month, alongside group events
                like STEM Exploration Days and company visits with Microsoft and
                Google.
              </p>
            </div>
          </div>
        </div>
      </div> */}
      <div className="mentorship-intro-bg">
        <div className="page-container">
          <p className="mentorship-intro-text">
            Excited to find your people in STEM? Footsteps pairs high school
            students with Northeastern undergrad mentors for one-on-one
            guidance, real talk about college and careers, and a friendly face
            cheering you on. Mentors and mentees connect however works best for
            them, whether that's in person, Slack, Zoom, or a mix of it all,
            with monthly check-ins and fun group events all year long!
          </p>
        </div>
      </div>

      {/* footsprint graphic */}

      <div className="footprint-divider">
        <svg
          className="footprint-trail"
          viewBox="0 0 800 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <path
              id="footprint"
              d="M11 3C15 3 18 7 18 13C18 19 15 23 11 23C7 23 4 19 4 13C4 7 7 3 11 3Z
           M11 26C17 26 21 32 21 40C21 48 17 54 11 54C5 54 1 48 1 40C1 32 5 26 11 26Z"
            />
          </defs>

          <use
            href="#footprint"
            x="20"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.55"
            transform="rotate(-8 31 78)"
          />
          <use
            href="#footprint"
            x="80"
            y="25"
            fill="var(--accent-pink)"
            opacity="0.55"
            transform="rotate(10 91 48) scale(-1,1) translate(-182,0)"
          />
          <use
            href="#footprint"
            x="140"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.6"
            transform="rotate(-8 151 78)"
          />
          <use
            href="#footprint"
            x="200"
            y="22"
            fill="var(--accent-pink)"
            opacity="0.6"
            transform="rotate(10 211 45) scale(-1,1) translate(-422,0)"
          />
          <use
            href="#footprint"
            x="260"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.65"
            transform="rotate(-8 271 78)"
          />
          <use
            href="#footprint"
            x="320"
            y="22"
            fill="var(--accent-pink)"
            opacity="0.65"
            transform="rotate(10 331 45) scale(-1,1) translate(-662,0)"
          />
          <use
            href="#footprint"
            x="380"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.7"
            transform="rotate(-8 391 78)"
          />
          <use
            href="#footprint"
            x="440"
            y="22"
            fill="var(--accent-pink)"
            opacity="0.7"
            transform="rotate(10 451 45) scale(-1,1) translate(-902,0)"
          />
          <use
            href="#footprint"
            x="500"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.75"
            transform="rotate(-8 511 78)"
          />
          <use
            href="#footprint"
            x="560"
            y="22"
            fill="var(--accent-pink)"
            opacity="0.75"
            transform="rotate(10 571 45) scale(-1,1) translate(-1142,0)"
          />
          <use
            href="#footprint"
            x="620"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.8"
            transform="rotate(-8 631 78)"
          />
          <use
            href="#footprint"
            x="680"
            y="22"
            fill="var(--accent-pink)"
            opacity="0.8"
            transform="rotate(10 691 45) scale(-1,1) translate(-1382,0)"
          />
          <use
            href="#footprint"
            x="740"
            y="55"
            fill="var(--dark-teal)"
            opacity="0.85"
            transform="rotate(-8 751 78)"
          />
        </svg>
      </div>

      {/* Get Involved: Mentor / Mentee cards */}
      <div className="mentorship-cards-bg">
        <div className="page-container mentorship-cards">
          <div className="mentorship-card mentor-card">
            <h3 className="mentorship-card-title">Become a Mentor</h3>
            <p className="mentorship-card-description">
              Share your experience, offer guidance, and be the person you wish
              you'd had in high school. Open to all Northeastern undergrads.
            </p>
            <ul className="mentorship-card-list">
              {mentorExpectations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfX0RNIzzdl_DMSzl3cwqP0yHGgJeOY9Yc5b1vG9hkvV_ENmA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="mentorship-btn mentor-btn"
            >
              Apply to Mentor
            </a>
          </div>

          <div className="mentorship-card mentee-card">
            <h3 className="mentorship-card-title">Become a Mentee</h3>
            <p className="mentorship-card-description">
              Whether STEM feels exciting or a little intimidating, you don't
              have to figure it out alone. We'll match you with a mentor who
              gets it.
            </p>
            <ul className="mentorship-card-list">
              {menteeExpectations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeurLJ7pkn7esfUK98aCJ3O01eK_HKQ6VNYo3JbopPr2LYKag/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="mentorship-btn mentee-btn"
            >
              Apply to be a Mentee
            </a>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div className="resources-bg">
        <div className="page-container">
          <div className="resources-header">
            <h2 className="resources-title">Resources</h2>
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

          <div className="resources-columns">
            <div className="resources-column">
              <h3 className="resources-column-title">For Mentors</h3>
              {mentorResources.map((r, i) => (
                <div key={i} className="resource-item">
                  <h4 className="resource-item-title">{r.title}</h4>
                  <p className="resource-item-description">{r.description}</p>
                </div>
              ))}
            </div>

            <div className="resources-column">
              <h3 className="resources-column-title">For Mentees</h3>
              {menteeResources.map((r, i) => (
                <div key={i} className="resource-item">
                  <h4 className="resource-item-title">
                    {r.link ? (
                      <a
                        href={r.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {r.title}
                      </a>
                    ) : (
                      r.title
                    )}
                  </h4>
                  <p className="resource-item-description">{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}