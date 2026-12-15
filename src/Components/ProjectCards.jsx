const ProjectCards = ({ projects }) => (
  <div className="project-list">
    {projects.map((project) => (
      <article key={project.title} className="project-card">
        <div className="project-preview" aria-hidden="true">
          <div className="project-cover">
            <span className="project-mark">{project.title}</span>
          </div>
        </div>
        <div className="project-copy">
          <div className="project-entry-heading">
            <h3>{project.title}</h3>
            <p className="project-status" data-planned={project.planned}>{project.status}</p>
          </div>
          <p className="project-description">{project.description}</p>
        </div>
        <div className="project-meta">
          <p className="project-stack">{project.stack}</p>
          {project.sourceUrl && (
            <a className="project-link" href={project.sourceUrl} aria-label={`View ${project.title} on GitHub`}>
              View code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </article>
    ))}
  </div>
);

export default ProjectCards;
