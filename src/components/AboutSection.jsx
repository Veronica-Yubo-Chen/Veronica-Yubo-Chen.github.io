import { useEffect } from 'react';
import { PILLARS } from '../data/portfolioData';
import Icon from './Icon';

export default function AboutSection() {
  useEffect(() => {
    if (document.querySelector('script[src*="tenor.com/embed.js"]')) return;
    const s = document.createElement('script');
    s.src = 'https://tenor.com/embed.js';
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <section className="section about-compact" id="about" aria-labelledby="about-heading" role="region">
      <h2 id="about-heading" className="about-heading-xl">About</h2>
      <div className="about-card about-intro">
        <p className="lead-text">
          <strong>Senior Analyst, Data &amp; AI Engineering</strong> at <strong>Rio Tinto</strong>{' '}
          (promoted August 2026 from Graduate Software Engineer). I build enterprise AI systems
          teams can trust: <span className="hl">retrieval and agents people actually use</span>,
          with the <span className="hl">evaluation, tracing, guardrails and cost attribution</span>{' '}
          that make them safe to run.
        </p>
        <p>
          Recent work includes the organisation-level <strong>Bedrock Guardrails baseline</strong>{' '}
          (170/173 validation tests passing), <span className="hl">AI cost and TCO mapping across
          40 AWS accounts</span>, cross-account infrastructure templates, and AgentCore migration
          agents — backed by an <strong>MPhil</strong> in trustworthy, uncertainty-aware medical
          imaging AI, 3 research publications, and a First Class Honours software engineering
          degree from QUT. I also tutor and mark at QUT across 7 courses.
        </p>
      </div>

      <div className="about-card pillars-card" aria-labelledby="about-pillars-heading">
        <h3 id="about-pillars-heading" className="mini-heading">Core Pillars</h3>
        <div className="pillar-grid" role="list">
          {PILLARS.map((p) => (
            <div className="pillar" role="listitem" key={p.title}>
              <div className="pillar-icon" aria-hidden="true"><Icon name={p.icon} size={22} /></div>
              <div className="pillar-body">
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-lp-row">
        <div className="lp-gif-wrapper lp-gif-small" role="img" aria-label="Animated Little Prince GIF (windy)">
          <div className="tenor-gif-embed" data-postid="7976072" data-share-method="host" data-aspect-ratio="1.78571" data-width="100%">
            <a href="https://tenor.com/view/el-principito-windy-gif-7976072" rel="noopener" target="_blank">El Principito GIF</a>{' '}
            from <a href="https://tenor.com/search/el-gifs" rel="noopener" target="_blank">El GIFs</a>
          </div>
        </div>
        <blockquote className="about-quote">
          <p>Research discipline becomes production engineering habits — so AI systems remain useful long after launch.</p>
        </blockquote>
      </div>
    </section>
  );
}
