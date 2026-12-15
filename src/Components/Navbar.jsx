import { useEffect, useState } from "react";
import { GitHubMark } from "./ProfileLinks";

const links = [
  {
    name: "Home",
    href: "#/",
    icon: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 21v-7h6v7" /></>,
  },
  {
    name: "Experience",
    shortName: "Work",
    href: "#experience",
    sectionId: "experience",
    icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-10 0v2h2v-2" /></>,
  },
  {
    name: "Skills",
    href: "#skills",
    sectionId: "skills",
    icon: <><path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v6h5M8 13h8m-8 4h8" /></>,
  },
  {
    name: "Projects",
    href: "#/projects",
    sectionId: "projects",
    icon: <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M8 13h8m-8 3h5" /></>,
  },
  {
    name: "GitHub",
    href: "https://github.com/ugupta17k",
    icon: <GitHubMark />,
  },
];

const Navbar = ({ isProjects, theme, onToggleTheme }) => {
  const [visibleSection, setVisibleSection] = useState("#/");
  const isLight = theme === "light";
  const current = isProjects ? "#/projects" : visibleSection;

  useEffect(() => {
    if (isProjects) return;

    const sections = links.filter(({ sectionId }) => sectionId).map(({ sectionId, href }) => ({
      element: document.getElementById(sectionId),
      href,
    }));
    let activeIndex = -1;

    const updateVisibleSection = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const readingLine = clientHeight * 0.4;

      if (scrollTop <= 1) {
        activeIndex = -1;
      } else if (scrollTop + clientHeight >= scrollHeight - 1) {
        activeIndex = sections.length - 1;
      } else {
        activeIndex = sections.findLastIndex(({ element }, index) => {
          const scrollBuffer = index <= activeIndex ? 24 : -24;
          return element.getBoundingClientRect().top <= readingLine + scrollBuffer;
        });
      }

      setVisibleSection(sections[activeIndex]?.href || "#/");
    };

    updateVisibleSection();
    window.addEventListener("scroll", updateVisibleSection, { passive: true });
    window.addEventListener("resize", updateVisibleSection);
    return () => {
      window.removeEventListener("scroll", updateVisibleSection);
      window.removeEventListener("resize", updateVisibleSection);
    };
  }, [isProjects]);

  return (
    <div className="site-dock">
      <nav className="site-nav" aria-label="Main navigation">
        {links.map(({ name, shortName, href, icon }) => (
          <a className="dock-action" key={href} href={href} aria-label={name} aria-current={current === href ? (href === "#/" || isProjects ? "page" : "location") : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            <span className={shortName ? "dock-label-full" : undefined}>{name}</span>
            {shortName && <span className="dock-label-short">{shortName}</span>}
          </a>
        ))}
      </nav>
      <button className="dock-action theme-toggle" type="button" onClick={onToggleTheme} aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {isLight
            ? <path d="M20.7 14.4A8.8 8.8 0 0 1 9.6 3.3 9 9 0 1 0 20.7 14.4Z" />
            : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>}
        </svg>
        <span aria-hidden="true">{isLight ? "Dark" : "Light"}</span>
      </button>
    </div>
  );
};

export default Navbar;
