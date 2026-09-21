import FsNav from "../FsNavigation";
import Footer from "../footer";
// @ts-ignore
import "./style.css";

type EventStatus = "confirmed" | "tbd";

interface EventItem {
  month: string;
  day: string;
  title: string;
  description: string;
  tag: string;
  status: EventStatus;
  link?: string;
}

const nextMeeting: EventItem = {
  month: "SEP",
  day: "29",
  title: "What Makes a Great Mentor",
  description:
    "Mentor applications due, plus a look ahead at our fall fundraiser. Come meet the club and learn what mentorship at Footsteps looks like.",
  tag: "General Meeting",
  status: "confirmed",
};

const featuredEvents: EventItem[] = [
  {
    month: "OCT",
    day: "04",
    title: "Footsteps for Ghana Fundraiser",
    description:
      "Paint a Pumpkin, Warm a Heart, Fall into Giving! Decorate a mini pumpkin and grab apple cider or hot cocoa. All proceeds support STEM education, school supplies, and resources for students in Ghana.",
    tag: "Fundraiser",
    status: "confirmed",
  },
  {
    month: "OCT",
    day: "TBD",
    title: "STEM Exploration Day with Fenway High School",
    description:
      "A full day on campus for Fenway High School students: campus tours, a hands-on Makerspace experience, a STEM panel with Footsteps members, and time to connect with mentors.",
    tag: "Outreach",
    status: "tbd",
  },
  {
    month: "NOV",
    day: "10",
    title: "Mid-Semester Mixer with High Schoolers",
    description:
      "A social, skill-building afternoon for mentors and mentees to connect in person halfway through the semester.",
    tag: "Social",
    status: "tbd",
  },
];
function EventCard({ event, minimal = false }: { event: EventItem; minimal?: boolean }) {
  return (
    <div className={`event-card ${event.status === "tbd" ? "event-card-tbd" : ""}`}>
      <div className="event-card-date">
        <span className="event-card-month">{event.month}</span>
        <span className="event-card-day">{event.day}</span>
      </div>
      <div className="event-card-body">
        <span className="event-card-tag">{event.tag}</span>
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-description">{event.description}</p>
        {!minimal && (
          <>
            <p className="event-card-note">Details still being finalized, check back soon!</p>
            {event.link ? (
              <a
                href={event.link}
                target="_blank"
                rel="noopener noreferrer"
                className="event-card-btn"
              >
                More Info
              </a>
            ) : (
              <button className="event-card-btn event-card-btn-disabled" disabled>
                Details Coming Soon
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <div id="fs-events">
      <FsNav />

      <div className="fs-events-title">Upcoming Events</div>

      {/* Meeting cadence banner */}
      <div className="meeting-cadence-bg">
        <div className="page-container meeting-cadence">
          <div className="meeting-cadence-text">
            <span className="meeting-cadence-label">General Meetings</span>
            <p className="meeting-cadence-detail">
              Every other Tuesday, 5:00–6:00 PM in Egan Center Room 206. All
              members and prospective members are welcome to attend!
            </p>
          </div>
        </div>
      </div>

      {/* Next meeting spotlight */}
      <div className="events-section-bg">
        <div className="page-container">
          <div className="events-section-header">
            <h2 className="events-section-title">Next Meeting</h2>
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

          <div className="next-meeting-wrap">
            <EventCard event={nextMeeting} minimal />
          </div>
        </div>
      </div>

      {/* Featured events */}
      <div className="events-section-bg meetings-list-bg">
        <div className="page-container">
          <div className="events-section-header">
            <h2 className="events-section-title">Featured This Semester</h2>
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

          <div className="events-grid">
            {featuredEvents.map((event, i) => (
              <EventCard event={event} key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Past events placeholder */}
      <div className="events-section-bg past-events-bg">
        <div className="page-container">
          <div className="events-section-header">
            <h2 className="events-section-title">Past Events</h2>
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

          <div className="past-events-placeholder">
            <p className="past-events-placeholder-text">
              No past events to display
              {/* Our first events of the semester are coming up soon! Check back
              here for photos and recaps once they happen. */}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}