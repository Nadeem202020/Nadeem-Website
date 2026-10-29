import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import ExperienceCard from "./ExperienceCard";
import "./Experience.css";

export default function Experience({ experience }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      className={`experience ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="experience-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Career Trajectory</span>
        <h2 id="experience-heading" className="section-title">
          Experience
        </h2>
      </div>

      <div className="timeline-container">
        <div className="timeline-line" aria-hidden="true"></div>

        <div className="cards-list">
          {experience?.map((item, idx) => (
            <ExperienceCard
              key={item.id || idx}
              item={item}
              isFirst={idx === 0}
              defaultExpanded={idx <= 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
