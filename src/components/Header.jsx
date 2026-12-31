import { CONTACT_LINKS, METRICS } from '../data/portfolioData';
import Icon from './Icon';

export default function Header() {
  return (
    <header>
      <div className="container">
        <img src="/profile-photo.png" alt="Yubo Chen profile photo" className="profile-img" />
        <h1>Yubo Chen (Veronica)</h1>
        <p className="subtitle"><span className="subtitle-role">Senior Analyst, Data &amp; AI Engineering</span><br />Enterprise AI Platforms &amp; Applied GenAI · Brisbane, Australia</p>
        <ul className="hero-metrics" aria-label="Key results">
          {METRICS.map((m) => (
            <li key={m.label}>
              <span className="hero-metric-value">{m.value}</span>
              <span className="hero-metric-label">{m.label}</span>
            </li>
          ))}
        </ul>
        <div className="header-contact-info">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="header-contact-item"
              aria-label={link.label}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(link.download ? { download: true } : {})}
            >
              <span className="contact-icon"><Icon name={link.icon} /></span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
