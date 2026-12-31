import { EXPERIENCE } from '../data/portfolioData';

function TagList({ tags, className = 'exp-tags' }) {
  return (
    <div className={className} aria-label="Key technologies">
      {tags.map((t) => <span key={t}>{t}</span>)}
    </div>
  );
}

function BulletList({ points }) {
  return (
    <ul>
      {points.map((p, i) => (
        <li key={i} dangerouslySetInnerHTML={{ __html: p }} />
      ))}
    </ul>
  );
}

export default function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading" role="region">
      <h2 id="experience-heading">Professional Experience</h2>
      <p className="section-lede">From graduate rotations to enterprise AI platform work — plus teaching at QUT since 2023.</p>
      <div className="experience-timeline">
        {EXPERIENCE.map((exp) => (
          <div className="experience-item" key={exp.title}>
            <h3>{exp.title}</h3>
            <div className="meta-row">
              <span className="date">{exp.date}</span>
              <span className="location">{exp.location}</span>
            </div>
            <TagList tags={exp.tags} />

            {exp.rotations
              ? exp.rotations.map((rot) => (
                  <div key={rot.heading}>
                    <h4 className="rotation-heading">{rot.heading}</h4>
                    <BulletList points={rot.points} />
                  </div>
                ))
              : <BulletList points={exp.points} />
            }
          </div>
        ))}
      </div>
    </section>
  );
}
