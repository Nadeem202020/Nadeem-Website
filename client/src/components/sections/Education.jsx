import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import TagBadge from "../ui/TagBadge";
import "./Education.css";

export default function Education({ education }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.15 });

  if (!education) return null;

  return (
    <section
      className={`education ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="education-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Academic Foundation</span>
        <h2 id="education-heading" className="section-title">
          Education
        </h2>
      </div>

      <div className="education-container">
        {/* Main Education Card */}
        <article className="education-card">
          <div className="education-header">
            <div className="education-info">
              <h3 className="institution">{education.institution}</h3>
              <p className="degree">{education.degree}</p>
              <p className="period">{education.period}</p>
            </div>

            {/* GPA Display */}
            <div className="gpa-display">
              <span className="gpa-label">Cumulative GPA</span>
              <span className="gpa-value">{education.gpa}</span>
              <span className="gpa-note">{education.gpaNote}</span>
            </div>
          </div>

          {/* Coursework Tags */}
          {education.coursework && education.coursework.length > 0 && (
            <div className="coursework-section">
              <p className="coursework-label">Relevant Coursework</p>
              <div className="coursework-tags">
                {education.coursework.map((course, idx) => (
                  <TagBadge key={idx} label={course} />
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Thesis Card */}
        {education.thesis && (
          <article className="thesis-card">
            <div className="thesis-header">
              <div className="thesis-meta">
                <span className="thesis-label">Bachelor Thesis</span>
                {education.thesis.period && (
                  <span className="thesis-period">
                    {education.thesis.period}
                  </span>
                )}
              </div>
              <span className="grade-badge">
                Grade: {education.thesis.grade}
              </span>
            </div>

            <h3 className="thesis-title">{education.thesis.title}</h3>
            <p className="thesis-description">{education.thesis.description}</p>

            {/* Metric Callout */}
            <div className="metric-callout">
              <span className="metric-value">+52.9%</span>
              <span className="metric-label">over Uber&apos;s CNN baseline</span>
            </div>

            {/* Tech Tags */}
            {education.thesis.tech && education.thesis.tech.length > 0 && (
              <div className="thesis-tech-tags">
                {education.thesis.tech.map((tech, idx) => (
                  <TagBadge key={idx} label={tech} />
                ))}
              </div>
            )}
          </article>
        )}
      </div>
    </section>
  );
}
