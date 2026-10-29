import { useMemo, useRef, useState } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import ProjectCard from "../ui/ProjectCard";
import "./Projects.css";

const categories = [
  "All",
  "AI / ML",
  "Backend",
  "Data Engineering",
  "Full Stack",
  "Embedded",
  "Project Management",
  "Security / Networking",
];

export default function Projects({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.05 });

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.category === cat).length;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section
      className={`projects ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="projects-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Engineering &amp; Research</span>
        <h2 id="projects-heading" className="section-title">
          Projects
        </h2>
      </div>

      {/* Accessible Filter Bar */}
      <div
        className="filter-bar"
        role="toolbar"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => {
          const isActive = activeFilter === category;
          const count = categoryCounts[category] ?? 0;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              className={`filter-button ${isActive ? "active" : ""}`}
              onClick={() => setActiveFilter(category)}
            >
              <span>{category}</span>
              <span className="filter-count" aria-hidden="true">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id || idx}
            className="project-card-wrapper"
            style={{
              animationDelay: `${Math.min(idx * 0.06, 0.36)}s`,
            }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <p>No projects match this filter. Select &ldquo;All&rdquo; to view all projects.</p>
        </div>
      )}
    </section>
  );
}
