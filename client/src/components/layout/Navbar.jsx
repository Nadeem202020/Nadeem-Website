import { useState, useEffect } from "react";
import "./Navbar.css";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Leadership", id: "volunteering" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sectionIds = ["hero", ...navLinks.map((link) => link.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <nav className="navbar-container" aria-label="Main navigation">
        {/* Accessible Logo Button */}
        <button
          type="button"
          className="navbar-logo"
          aria-label="Nadeem Mohamed Soliman — Back to top"
          onClick={() => scrollToSection("hero")}
        >
          <span className="logo-monogram">NM</span>
          <span className="logo-dot" aria-hidden="true"></span>
        </button>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                className={`nav-link ${isActive ? "active" : ""}`}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            );
          })}
          <a
            href={`${import.meta.env.BASE_URL}portfolio.pdf`}
            className="resume-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume PDF
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu" id="mobile-navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                className={`mobile-nav-link ${isActive ? "active" : ""}`}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            );
          })}
          <a
            href={`${import.meta.env.BASE_URL}portfolio.pdf`}
            className="mobile-resume-button"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            Resume PDF
          </a>
        </div>
      )}
    </header>
  );
}
