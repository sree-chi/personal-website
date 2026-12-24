import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, onClick }) => (
  <button onClick={onClick} className="project-card">
    <div className="project-card-body">
      <div className="card-title-row">
        <h2>{project.title}</h2>
        <ArrowUpRight size={20} />
      </div>
      <p>{project.description}</p>
      <div className="tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
    </div>
  </button>
);

export default ProjectCard;
