const ExperienceCard = ({ role, company, date, description, skills, bullets = [] }) => (
  <article className="experience-card">
    <div className="experience-date">{date}</div>
    <div>
      <h2>{role}</h2>
      <p className="card-subtitle">{company}</p>
      {description && <p>{description}</p>}
      <ul className="detail-list">{bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
      <div className="tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
    </div>
  </article>
);

export default ExperienceCard;
