import { ArrowUpRight, Mail } from 'lucide-react';

const sections = [
  { id: 'internships', label: 'Internships', description: 'Industry experience' },
  { id: 'projects', label: 'Projects', description: 'Software & systems' },
  { id: 'research', label: 'Research', description: 'Quantum & computational research' },
];

const ContactLinks = () => (
  <section className="contact-section" aria-label="Contact links">
    <div className="contact-links">
      <a className="contact-link" href="mailto:schin68@illinois.edu">
        <Mail size={16} aria-hidden="true" /> Email
      </a>
      <a className="contact-link" href="https://github.com/sree-chi" target="_blank" rel="noopener noreferrer">
        <svg width="16" height="16" aria-hidden="true"><use href="/icons.svg#github-icon" /></svg> GitHub
      </a>
      <a className="contact-link" href="https://www.linkedin.com/in/sree-chi/" target="_blank" rel="noopener noreferrer">
        <svg width="15" height="15" aria-hidden="true"><use href="/icons.svg#linkedin-icon" /></svg> LinkedIn
      </a>
    </div>
  </section>
);
const NavHero = ({ isCompact, activeSection, onNavClick, isTransitioning }) => (
  <>
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <button className="wordmark" onClick={() => onNavClick('home')} disabled={isTransitioning} aria-label="Sreehaas Chinnala, home">
          <span className="wordmark-symbol" lang="te">శ్రీ</span>
          <span className="wordmark-name" aria-hidden="true">
            <span className="wordmark-track">
              <span>Sreehaas Chinnala</span>
              <span lang="te">శ్రీహాస్ చిన్నాల</span>
            </span>
          </span>
        </button>
        <div className="nav-links">
          {sections.map(({ id, label }) => (
            <button key={id} aria-current={activeSection === id ? 'page' : undefined}
              onClick={() => onNavClick(id)} disabled={isTransitioning}>
              {label}
            </button>
          ))}
        </div>
      </nav>
    </header>
    {!isCompact && (
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 id="home-title">Sreehaas<br />{' '}Chinnala<span className="accent">.</span></h1>
            <p className="hero-role">Computer science · Software engineering · Research</p>
            <p className="hero-description">I build software and explore how machine learning, intelligent systems, and scientific data can help solve complex problems.</p>
          </div>
        </div>
        <div className="hero-sections">
          {sections.map(({ id, label, description }) => (
            <button key={id} onClick={() => onNavClick(id)}>
              <span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight size={22} />
            </button>
          ))}
        </div>
        <ContactLinks />
      </section>
    )}
  </>
);

export default NavHero;
