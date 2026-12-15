import ProjectCards from "./ProjectCards";
import { projectList } from "../data/projects";

const ProjectsPage = () => (
  <>
    <main className="projects-page portfolio-inset">
      <a className="projects-back text-link" href="#/">
        <span aria-hidden="true">←</span> Back to home
      </a>
      <h1>Projects</h1>
      <ProjectCards projects={projectList} />
    </main>
    <footer className="portfolio-footer portfolio-inset">
      <span>Ujjwal Gupta</span>
      <a href="#/">Back to home</a>
    </footer>
  </>
);

export default ProjectsPage;
