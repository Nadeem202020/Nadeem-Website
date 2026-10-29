import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import SkillBadge from "../ui/SkillBadge";
import "./Skills.css";

export default function Skills({ skills = [] }) {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      className={`skills ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-labelledby="skills-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">Technical Stack</span>
        <h2 id="skills-heading" className="section-title">
          Skills &amp; Technologies
        </h2>
      </div>

      <div className="skills-container">
        {Array.isArray(skills) &&
          skills.map((category, idx) => (
            <div key={category.name || idx} className="skill-category">
              <div className="skill-category-header">
                <h3 className="category-name">{category.name}</h3>
                {Array.isArray(category.skills) && (
                  <span className="category-count" aria-hidden="true">
                    {category.skills.length}
                  </span>
                )}
              </div>
              <div className="skills-row">
                {Array.isArray(category.skills) &&
                  category.skills.map((skill, skillIdx) => (
                    <SkillBadge key={skillIdx} label={skill} />
                  ))}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
