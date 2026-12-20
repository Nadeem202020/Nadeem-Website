import { useEffect, useRef, useState } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import "./Hero.css";

const titles = [
  "Software Engineer",
  "Backend & Distributed Systems",
  "Dynamics 365 CE & Power Platform",
  "Data Pipelines & Applied AI/ML",
];

function getInitialReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Hero({
  meta,
  education,
  experience = [],
  experienceCount = 9,
  projectsCount = 13,
}) {
  const sectionRef = useRef(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getInitialReducedMotion,
  );

  const isVisible = useScrollAnimation(sectionRef, {
    threshold: 0.15,
    triggerOnce: false,
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const listener = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener?.("change", listener);
    return () => mediaQuery.removeEventListener?.("change", listener);
  }, []);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) {
      return undefined;
    }

    const currentTitle = titles[titleIndex];
    let deleteTimer = null;

    const timer = setTimeout(
      () => {
        if (isDeleting) {
          setDisplayedTitle(
            currentTitle.substring(0, displayedTitle.length - 1),
          );
          if (displayedTitle.length <= 1) {
            setIsDeleting(false);
            setTitleIndex((prev) => (prev + 1) % titles.length);
          }
        } else if (displayedTitle.length < currentTitle.length) {
          setDisplayedTitle(
            currentTitle.substring(0, displayedTitle.length + 1),
          );
        } else {
          deleteTimer = setTimeout(() => setIsDeleting(true), 1500);
        }
      },
      isDeleting ? 50 : 75,
    );

    return () => {
      clearTimeout(timer);
      if (deleteTimer) clearTimeout(deleteTimer);
    };
  }, [displayedTitle, isDeleting, titleIndex, isVisible, prefersReducedMotion]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const activeTitleText = prefersReducedMotion ? titles[0] : displayedTitle;

  const currentCompanies = experience
    .filter((item) => item.period?.toLowerCase().includes("present"))
    .map((item) => item.company)
    .filter(Boolean);
  const currentLabel =
    currentCompanies.length > 0
      ? currentCompanies.join(" · ")
      : "PwC Middle East — ETIC";

  const proofMetrics = [
    {
      value: education?.gpa || "1.24 / 5.0",
      label: "GUC German GPA",
      detail: "1.0 is highest possible",
    },
    {
      value: "+52.9%",
      label: "A+ Bachelor Thesis",
      detail: "ViT over Uber CNN baseline",
    },
    {
      value: `${experienceCount}`,
      label: "Engineering Roles",
      detail: "PwC, Turuq, Aman Raya & more",
    },
    {
      value: `${projectsCount}`,
      label: "Systems Shipped",
      detail: "Microservices, RAG, Data & CV",
    },
  ];

  return (
    <section
      className={`hero ${isVisible ? "section-visible" : "section-hidden"}`}
      ref={sectionRef}
      aria-label="Introduction"
    >
      <div className="hero-content">
        {/* Live Career Status Pill */}
        <div className="hero-status-pill">
          <span className="status-dot" aria-hidden="true"></span>
          <span className="status-text">
            Currently at <strong>{currentLabel}</strong>
          </span>
        </div>

        <h1 className="hero-name">{meta?.name || "Nadeem Mohamed Soliman"}</h1>

        <div className="hero-typewriter" aria-label={titles[0]}>
          <span className="typewriter-text" aria-hidden="true">
            {activeTitleText}
          </span>
          {!prefersReducedMotion && (
            <span className="typewriter-cursor" aria-hidden="true"></span>
          )}
        </div>

        <p className="hero-tagline">{meta?.tagline}</p>

        <div className="hero-buttons">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => scrollToSection("projects")}
          >
            Explore Projects
          </button>
          <a
            href={`${import.meta.env.BASE_URL}portfolio.pdf`}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume PDF
          </a>
        </div>

        {/* Signature Engineering Telemetry Strip */}
        <dl className="hero-telemetry" aria-label="Key engineering highlights">
          {proofMetrics.map((metric) => (
            <div key={metric.label} className="telemetry-item">
              <dt className="telemetry-label">{metric.label}</dt>
              <dd className="telemetry-value">{metric.value}</dd>
              <dd className="telemetry-detail">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
