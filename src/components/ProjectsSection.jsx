import { PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading" role="region">
      <h2 id="projects-heading">Featured Work</h2>
      <p className="section-lede">One card per piece of work — what it is, why it matters, then the details.</p>
      <div className="projects-timeline">
        {PROJECTS.map((proj) => (
          <article className="project-item" key={proj.title}>
            <h3>
              {proj.href
                ? <a href={proj.href} target="_blank" rel="noopener noreferrer">{proj.title}</a>
                : proj.title}
            </h3>
            <p className="project-intro">{proj.intro}</p>
            <div className="meta-row">
              <span className="date">{proj.date}</span>
              <span className="location">{proj.location}</span>
            </div>
            <div className="project-tags" aria-label="Key technologies and domains">
              {proj.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <ul className="project-points">
              {proj.points.map((p, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
