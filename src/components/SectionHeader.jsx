const SectionHeader = ({ icon, title, description }) => (
  <div className="section-heading">
    <span className="section-icon">{icon}</span>
    <h1>{title}<span className="accent">.</span></h1>
    {description && <p>{description}</p>}
  </div>
);

export default SectionHeader;
