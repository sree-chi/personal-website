import { useState } from 'react';
import { Briefcase, Code, Microscope } from 'lucide-react';

import projects from './data/projects';
import research from './data/research';

import NavHero from './components/NavHero';
import SectionHeader from './components/SectionHeader';
import ExperienceCard from './components/ExperienceCard';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import ResearchCard from './components/ResearchCard';



/* ─────────────────────────────────────────────────
   Main Portfolio Component
───────────────────────────────────────────────── */
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedDetail, setSelectedDetail] = useState(null);
  const isCompact = activeSection !== 'home';

  const handleNavClick = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const target = event.target.closest('button, a, .experience-card');
    if (!target) return;
    const bounds = target.getBoundingClientRect();
    target.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
    target.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <>
      <div className={`site-shell${isCompact ? '' : ' home-page'}`} onPointerMove={handlePointerMove}>
        <NavHero
          isCompact={isCompact}
          activeSection={activeSection}
          onNavClick={handleNavClick}
        />

        <main className="site-main">
          {isCompact && (
            <div className="section-container" key={activeSection}>
              {activeSection === 'internships' && (
                <section className="portfolio-section">
                  <SectionHeader icon={<Briefcase />} title="Internships" description="Engineering experience across applied AI, computer vision, and full-stack software." />
                  <div className="experience-list">
                    <ExperienceCard
                      role="Software Engineering Intern"
                      company="CarMax"
                      date="June 2026 – August 2026"
                      description=""
                      skills={['Azure', 'React', 'Python', 'APIs', 'REST']}
                      bullets={[
                        "Analyzed user experiences and modified CarMax's online Sell My Car pipeline to increase user retention and engagement - ultimately improving totals by $60 million of online appraisals annually",
                        "Constructed, trained, and tested client-side (sub-200 ms) machine learning and deep learning blur detection models to improve buyer-side efficiency in appraising submitted images",
                        "Won 3rd place out of 37 competing teams at the CarMax company-wide hackathon, by developing an Azure-powered application that tracks store shipments and alerts in-store employees of real-time supply issues"
                      ]}
                    />
                    <ExperienceCard
                      role="Computer Vision Research Intern"
                      company="NYU Stern Department of Economics"
                      date="December 2025 – February 2026"
                      description=""
                      skills={['Python', 'OpenCV', 'PaddleOCR', 'TesseractOCR']}
                      bullets={[
                        "Accomplished automated newspaper layout segmentation, as measured by >95% detection of long page divider lines, by combining OpenCV morphological line extraction with PaddleOCR for structure-aware OCR preprocessing",
                        "Improved OCR accuracy on historical scans, as measured by ~40% reduction in text misclassification across column boundaries, by masking and segmenting page regions using detected layout rules before OCR",
                        "Scaled document parsing pipeline, measured by consistent processing across multi-decade newspaper scans, by integrating OpenCV-based vision preprocessing with PaddleOCR for text–image–layout association"
                      ]}
                    />
                    <ExperienceCard
                      role="Software Development Intern"
                      company="APS Data Technologies"
                      date="May 2025 – December 2025"
                      description=""
                      skills={['Python', 'React']}
                      bullets={[
                        "Facilitated community incident management as measured by 50,000+ active users, by developing a full-stack reporting system with Next.js and Firebase Firestore",
                        "Accelerated ward-based data retrieval as measured by a 40% reduction in load times, by implementing optimized Firestore indexes and RESTful endpoints",
                        "Scaled reporting capabilities as measured by a 99% system uptime across 6 categories, by designing a secure data pipeline with environment-safe Firebase configurations"
                      ]}
                    />
                    <ExperienceCard
                      role="AI Engineering Intern"
                      company="eAlliance"
                      date="May 2024 – May 2025"
                      description=""
                      skills={['Python', 'n8n.io', 'LangChain']}
                      bullets={[
                        "Delivered accelerated AI-driven question answering, as measured by roughly 200% gains in response efficiency, by deploying Retrieval-Augmented Generation (RAG) pipelines and refined prompt optimization techniques",
                        "Enabled over 10+ end-to-end business workflow automation for 20+ corporate clients by leveraging LLM APIs integrated with retrieval systems and structured prompting frameworks",
                      ]}
                    />
                  </div>
                </section>
              )}


              {activeSection === 'projects' && (
                <section className="portfolio-section">
                  <SectionHeader icon={<Code />} title="Projects" description="A selection of systems and tools I have built." />
                  <div className="project-grid">
                    {projects.map(project => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onClick={() => setSelectedDetail(project)}
                      />
                    ))}
                  </div>
                </section>
              )}



              {activeSection === 'research' && (
                <section className="portfolio-section">
                  <SectionHeader icon={<Microscope />} title="Research" description="Quantum algorithms and computational research at the University of Illinois Urbana-Champaign." />
                  <div className="research-list">
                    {research.map(entry => (
                      <ResearchCard key={entry.id} entry={entry} onClick={() => setSelectedDetail(entry)} />
                    ))}
                  </div>
                </section>
              )}

            </div>
          )}
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Sreehaas Chinnala</span>
          <span className="photo-credit"><a href="https://commons.wikimedia.org/wiki/File:Foellinger_Auditorium_University_of_Illinois_at_Urbana-Champaign_from_mid-quad.jpg" target="_blank" rel="noopener noreferrer">Foellinger Auditorium by Beyond My Ken</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · Cropped and shaded for display</span>
        </footer>
        <ProjectModal project={selectedDetail} onClose={() => setSelectedDetail(null)} />

      </div>
    </>
  );
};

export default Portfolio;
