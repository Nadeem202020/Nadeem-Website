import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Contact.css";

function ContactIcon({ id }) {
  switch (id) {
    case "email":
      return (
        <svg
          width="24"
          height="24"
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
          width="24"
          height="24"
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
          width="24"
          height="24"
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

export default function Contact({ meta }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.15 });

  const contactCards = [
    {
      id: "email",
      label: "Send an Email",
      href: `mailto:${meta?.email}`,
      text: meta?.email,
      external: false,
    },
    {
      id: "linkedin",
      label: "Connect on LinkedIn",
      href: meta?.linkedin,
      text: "linkedin.com/in/nadeem-soliman",
      external: true,
    },
    {
      id: "github",
      label: "Explore GitHub",
      href: meta?.github,
      text: "github.com/Nadeem202020",
      external: true,
    },
  ];

  return (
    <section
      className={`contact ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="contact-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Direct Channels</span>
        <h2 id="contact-heading" className="section-title">
          Get in Touch
        </h2>
      </div>

      <p className="contact-intro">
        Open to software engineering, backend architecture, and applied AI
        opportunities. Reach out directly via email or connect on LinkedIn and
        GitHub.
      </p>

      {/* Contact Cards */}
      <div className="contact-cards">
        {contactCards.map((card) => (
          <a
            key={card.id}
            href={card.href}
            className="contact-card"
            target={card.external ? "_blank" : undefined}
            rel={card.external ? "noopener noreferrer" : undefined}
          >
            <div className="contact-icon-box">
              <ContactIcon id={card.id} />
            </div>
            <p className="contact-label">{card.label}</p>
            <p className="contact-text">{card.text}</p>
          </a>
        ))}
      </div>

      {/* Location */}
      <p className="contact-location">Based in {meta?.location}</p>
    </section>
  );
}
