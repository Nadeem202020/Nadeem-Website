import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./About.css";

function AboutIcon({ id }) {
  switch (id) {
    case "location":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "email":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "github":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function About({ meta, about }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  const contactItems = [
    {
      id: "location",
      label: meta?.location,
      href: null,
    },
    {
      id: "email",
      label: meta?.email,
      href: `mailto:${meta?.email}`,
    },
    {
      id: "linkedin",
      label: "linkedin.com/in/nadeem-soliman",
      href: meta?.linkedin,
    },
    {
      id: "github",
      label: "github.com/Nadeem202020",
      href: meta?.github,
    },
  ];

  return (
    <section
      className={`about ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="about-heading"
    >
      <div className="about-container">
        {/* Left: Profile Photo */}
        <div className="about-photo">
          <div className="profile-frame">
            <img
              src={meta?.profilePhoto}
              alt={`${meta?.name || "Nadeem Mohamed Soliman"} portrait`}
              className="profile-image"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="about-content">
          <span className="section-eyebrow">Profile</span>
          <h2 id="about-heading" className="about-title">
            About Me
          </h2>
          <p className="about-summary">{about?.summary}</p>

          {/* Contact Info Pills */}
          <div className="contact-info">
            {contactItems.map((item) => (
              <div key={item.id} className="contact-item">
                <span className="contact-icon">
                  <AboutIcon id={item.id} />
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="contact-link"
                    target={item.id === "email" ? undefined : "_blank"}
                    rel={
                      item.id === "email" ? undefined : "noopener noreferrer"
                    }
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="contact-text">{item.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
