import { useEffect, useState } from "react";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import ProjectsPage from "./Components/ProjectsPage";
import "./Components/Hero.css";

const App = () => {
  const [hash, setHash] = useState(() => window.location.hash);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  const isProjects = hash === "#/projects";

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Keep the selected theme in this tab when storage is unavailable.
    }
  };

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f2f2f0" : "#101112";
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = isProjects ? "Projects | Ujjwal Gupta" : "Ujjwal Gupta | AI Engineer Intern";
    const section = hash === "#experience" || hash === "#skills"
      ? document.getElementById(hash.slice(1))
      : null;

    if (section) {
      section.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, isProjects]);

  return (
    <div className="portfolio-shell">
      <Navbar isProjects={isProjects} theme={theme} onToggleTheme={toggleTheme} />
      {isProjects ? <ProjectsPage /> : <Hero theme={theme} />}
    </div>
  );
};

export default App;
