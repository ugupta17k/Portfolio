import Landscape from "./Landscape";
import ProfileLinks from "./ProfileLinks";
import ProjectCards from "./ProjectCards";
import { projectList } from "../data/projects";

const skillGroups = [
  {
    name: "AI & machine learning",
    skills: ["Python", "NumPy", "pandas", "Matplotlib", "PyTorch", "Tensors", "LLM API integration"],
  },
  {
    name: "AI-assisted development",
    skills: ["Claude", "Codex", "Vibe coding"],
  },
  {
    name: "Full-stack development",
    skills: [
      "TypeScript", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Node.js",
      "Express.js", "REST APIs", "MongoDB", "PostgreSQL", "Prisma ORM", "Redis",
      "Zod", "WebSockets", "Socket.io",
    ],
  },
  {
    name: "DevOps",
    skills: ["AWS EC2", "Docker", "Kubernetes", "CI/CD", "Git", "GitHub"],
  },
];

const Hero = ({ theme }) => {
  return (
    <>
      <main id="main">
        <Landscape theme={theme} />

        <section className="profile portfolio-inset" aria-labelledby="profile-name">
          <div className="profile-heading">
            <img className="profile-photo" src="/img/DP.jpeg" width="104" height="104" alt="Portrait of Ujjwal Gupta" />
            <div className="profile-title">
              <h1 id="profile-name">Ujjwal Gupta</h1>
              <p className="profile-role">AI Engineer Intern &amp; Full-Stack Developer</p>
              <p className="profile-location">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Noida, India
              </p>
            </div>
          </div>
          <div className="profile-details">
            <p>
              I build full-stack HR applications in Python at <strong>County Space by County Group</strong>.
              I’m also learning machine learning through data analysis and hands-on work with PyTorch.
            </p>
          </div>
          <div className="profile-contact">
            <a className="action action-primary" href="mailto:ugupta17k@gmail.com">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Email me
            </a>
            <ProfileLinks />
          </div>
        </section>

        <section id="experience" className="portfolio-section portfolio-inset" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <details className="experience-card" open>
            <summary className="experience-toggle">
              <span className="experience-icon" aria-hidden="true">CS</span>
              <span className="experience-info">
                <span className="experience-company">
                  <strong>County Space</strong><span>by County Group</span>
                </span>
                <span className="experience-role">AI Engineer Intern</span>
              </span>
              <span className="experience-meta">
                <span className="experience-date"><time dateTime="2026-12">Dec 2026</time> – Present</span>
                <span className="experience-location">Noida, India</span>
                <svg className="experience-chevron" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </summary>
            <div className="experience-body">
              <ul className="experience-summary">
                <li>Build full-stack HR management applications in <strong>Python</strong>, connecting the web interface to backend workflows for day-to-day HR tasks.</li>
                <li>Develop <strong>facial recognition</strong> features in the HRMS and test how they work within the application.</li>
              </ul>
              <ul className="skill-list" aria-label="Skills used in this role">
                <li>Python</li>
                <li>Full-stack development</li>
                <li>HRMS</li>
                <li>Facial recognition</li>
              </ul>
            </div>
          </details>
        </section>

        <section id="skills" className="portfolio-section portfolio-inset" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Tech stack</h2>
          <div className="skill-grid">
            {skillGroups.map(({ name, skills }) => (
              <div className="skill-group" key={name}>
                <h3>{name}</h3>
                <ul className="skill-list">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="portfolio-section portfolio-inset" aria-labelledby="projects-heading">
          <div className="section-heading">
            <h2 id="projects-heading">Selected projects</h2>
            <a className="text-link" href="#/projects">All projects <span aria-hidden="true">↗</span></a>
          </div>
          <ProjectCards projects={projectList.slice(0, 2)} />
        </section>

        <figure className="closing-quote portfolio-inset">
          <blockquote>“I learn by building, then build better with what I learn.”</blockquote>
          <figcaption>Ujjwal Gupta</figcaption>
        </figure>
      </main>
      <footer className="portfolio-footer home-footer portfolio-inset">
        <p>Built by Ujjwal Gupta. Find me on <a href="https://github.com/ugupta17k">GitHub</a> or <a href="mailto:ugupta17k@gmail.com">email me</a>.</p>
        <p>© {new Date().getFullYear()} Ujjwal Gupta</p>
      </footer>
    </>
  );
};

export default Hero;
