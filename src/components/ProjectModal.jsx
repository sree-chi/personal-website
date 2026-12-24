import { X, GitBranch, ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [project]);

  if (!project) return null;
  const isResearch = project.kind === 'research';

  return (
    <dialog
      ref={dialogRef}
      className="glass-modal detail-modal"
      aria-labelledby="detail-modal-title"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="modal-panel flex flex-col max-h-[90vh]">
        <header className="flex items-center justify-between gap-3 p-6 border-b border-white/20 shrink-0">
          <div>
            <h3 id="detail-modal-title" className="text-2xl font-bold text-white">{project.title}</h3>
            {project.context && <p className="mt-1 text-sm text-[var(--accent)]">{project.context}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="modal-close p-2 text-white rounded-full border border-white/30 transition-colors shrink-0"
          >
            <X size={24} />
          </button>
        </header>

        <div className="p-6 md:p-8 overflow-y-auto">
          <div className="mb-8">
            <h4 className="text-sm uppercase tracking-wider text-[var(--muted)] font-semibold mb-3">
              {isResearch ? 'Research Overview' : 'Project Overview'}
            </h4>
            <p className="text-[var(--muted)] leading-relaxed text-base">{project.longDescription ?? project.description}</p>
          </div>

          {(isResearch || project.highlights?.length > 0) && (
            <div className="mb-8">
              <h4 className="text-sm uppercase tracking-wider text-[var(--muted)] font-semibold mb-3">
                {isResearch ? 'Research Highlights' : 'Key Highlights'}
              </h4>
              {project.highlights?.length ? (
                <ul className="space-y-2">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-[var(--muted)] leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : <p className="text-sm text-[var(--muted)]">Research highlights coming soon.</p>}
            </div>
          )}

          {project.tech?.length > 0 && (
            <div className="mb-8">
              <h4 className="text-sm uppercase tracking-wider text-[var(--muted)] font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-sky-200/10 text-[var(--accent)] text-sm font-medium rounded-full border border-sky-200/25">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!isResearch && (project.github || project.link) && (
            <div className="flex gap-3 pt-4 border-t border-white/20 flex-wrap">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="modal-action">
                  <GitBranch size={16} /> View on GitHub
                </a>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="modal-action">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default ProjectModal;
