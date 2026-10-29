import { useState } from "react";
import TagBadge from "../ui/TagBadge";
import "./ExperienceCard.css";

const PREVIEW_COUNT = 2;

export default function ExperienceCard({
  item,
  isFirst = false,
  defaultExpanded = false,
}) {
  const bullets = item.bullets || [];
  const hasOverflow = bullets.length > PREVIEW_COUNT;
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const visibleBullets =
    !hasOverflow || isExpanded ? bullets : bullets.slice(0, PREVIEW_COUNT);
  const isCurrent = item.period?.toLowerCase().includes("present");

  return (
    <article className={`experience-card ${isFirst ? "is-first" : ""}`}>
      {/* Timeline Node */}
      <div className="timeline-dot" aria-hidden="true">
        <span className={`dot-indicator ${isCurrent ? "current" : ""}`}></span>
      </div>

      {/* Card Content */}
      <div className="card-content">
        <div className="card-header">
          <div className="card-title-group">
            <div className="company-row">
              <h3 className="company-name">{item.company}</h3>
              {isCurrent && <span className="live-badge">Current</span>}
            </div>
            <p className="role">{item.role}</p>
          </div>
          <div className="header-badges">
            <span className="period">{item.period}</span>
            {item.type && <span className="job-type">{item.type}</span>}
          </div>
        </div>

        {/* Bullets List */}
        {visibleBullets.length > 0 && (
          <ul className="bullets-list">
            {visibleBullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}

        {/* Progressive Disclosure Toggle */}
        {hasOverflow && (
          <button
            type="button"
            className="toggle-button"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded
              ? "Show Fewer Details"
              : `Show ${bullets.length - PREVIEW_COUNT} More ${
                  bullets.length - PREVIEW_COUNT === 1
                    ? "Highlight"
                    : "Highlights"
                }`}
          </button>
        )}

        {/* Tech Tags */}
        {item.tech && item.tech.length > 0 && (
          <div className="tech-tags" aria-label="Technologies used">
            {item.tech.map((tech, idx) => (
              <TagBadge key={idx} label={tech} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
