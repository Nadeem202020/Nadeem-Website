import { useState } from "react";
import TagBadge from "../ui/TagBadge";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(Boolean(project.highlight));

  return (
    <article
      className={`project-card ${project.highlight ? "is-highlighted" : ""}`}
    >
      {/* Category & Featured Badges */}
      <div className="card-top">
        <span className="category-badge">{project.category}</span>
        {project.highlight && (
          <span className="highlight-badge">Featured System</span>
        )}
      </div>

      {/* Title */}
      <h3 className="project-title">{project.title}</h3>

      {/* Summary Description */}
      <p className="project-description">{project.description}</p>

      {/* Expandable Architecture Bullets */}
      {isExpanded && project.bullets && project.bullets.length > 0 && (
        <ul className="bullets-list">
          {project.bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      )}

      {/* Toggle Button */}
      {project.bullets && project.bullets.length > 0 && (
        <button
          type="button"
          className="toggle-button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded
            ? "Hide Architecture Details"
            : `View Architecture Details (${project.bullets.length})`}
        </button>
      )}

      {/* Tech Tags */}
      {project.tech && project.tech.length > 0 && (
        <div className="tech-tags" aria-label="Technologies used">
          {project.tech.map((tech, idx) => (
            <TagBadge key={idx} label={tech} />
          ))}
        </div>
      )}
    </article>
  );
}
