import { usePortfolioData } from "./hooks/usePortfolioData";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Education from "./components/sections/Education";
import Certifications from "./components/sections/Certifications";
import Volunteering from "./components/sections/Volunteering";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import "./App.css";

export default function App() {
  const { data, loading, error } = usePortfolioData();

  if (loading) {
    return (
      <div className="loading-container" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true"></div>
        <p>Loading portfolio…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container" role="alert">
        <h1>Unable to Load Portfolio</h1>
        <p>
          Portfolio data could not be loaded ({error}). Refresh the page to try
          again.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="error-container" role="alert">
        <h1>No Portfolio Data Available</h1>
        <p>Portfolio data could not be found. Refresh the page to try again.</p>
      </div>
    );
  }

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <div id="hero">
          <Hero
            meta={data.meta}
            education={data.education}
            experience={data.experience}
            experienceCount={data.experience?.length}
            projectsCount={data.projects?.length}
          />
        </div>
        <div id="about">
          <About meta={data.meta} about={data.about} />
        </div>
        <div id="experience">
          <Experience experience={data.experience} />
        </div>
        <div id="projects">
          <Projects projects={data.projects} />
        </div>
        <div id="skills">
          <Skills skills={data.skills?.categories || []} />
        </div>
        <div id="education">
          <Education education={data.education} />
        </div>
        <div id="certifications">
          <Certifications certifications={data.certifications} />
        </div>
        <div id="volunteering">
          <Volunteering volunteering={data.volunteering} />
        </div>
        <div id="contact">
          <Contact meta={data.meta} />
        </div>
      </main>
      <Footer meta={data.meta} />
    </div>
  );
}
