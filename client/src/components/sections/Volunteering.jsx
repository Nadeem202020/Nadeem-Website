import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Volunteering.css";

export default function Volunteering({ volunteering }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.15 });

  return (
    <section
      className={`volunteering ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="volunteering-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Community &amp; Mentorship</span>
        <h2 id="volunteering-heading" className="section-title">
          Volunteering &amp; Leadership
        </h2>
      </div>

      <div className="volunteering-grid">
        {volunteering?.map((item, idx) => (
          <article key={item.id || idx} className="volunteer-card">
            <div className="volunteer-header">
              <div>
                <h3 className="volunteer-role">{item.role}</h3>
                <p className="volunteer-organization">{item.organization}</p>
              </div>
              <span className="volunteer-period">{item.period}</span>
            </div>

            {item.bullets && item.bullets.length > 0 && (
              <ul className="volunteer-bullets">
                {item.bullets.map((bullet, bulletIdx) => (
                  <li key={bulletIdx}>{bullet}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
