import { ArrowUpRight } from 'lucide-react';

const ResearchCard = ({ entry: { title, context, description, icon: Icon }, onClick }) => (
  <button type="button" className="research-card" onClick={onClick} aria-haspopup="dialog">
    <div className="research-icon"><Icon size={30} strokeWidth={1.5} /></div>
    <div className="research-content">
      <p className="card-subtitle">{context}</p>
      <div className="card-title-row"><h2>{title}</h2><ArrowUpRight size={20} aria-hidden="true" /></div>
      <p>{description}</p>
    </div>
  </button>
);

export default ResearchCard;
