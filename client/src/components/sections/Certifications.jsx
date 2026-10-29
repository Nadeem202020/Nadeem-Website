import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Certifications.css";

export default function Certifications({ certifications }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.15 });

  return (
    <section
      className={`certifications ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="certifications-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Credentials</span>
        <h2 id="certifications-heading" className="section-title">
          Certifications
        </h2>
      </div>

      <div className="certifications-grid">
        {certifications?.map((cert, idx) => (
          <article key={cert.id || idx} className="certification-card">
            <div className="cert-meta">
              <span className="cert-issuer">{cert.issuer}</span>
              <span className="cert-date">{cert.date}</span>
            </div>
            <h3 className="cert-title">{cert.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
