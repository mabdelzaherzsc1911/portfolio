export default function ProjectCard({ project }) {
  return (
    <div className="card">
      <h3>{project.title}</h3>
      <div style={{ margin: "8px 0" }}>
        {project.tech.map((t,i) => <span key={i} style={{marginRight:"6px"}}>{t}</span>)}
      </div>
      <a href={project.live} target="_blank" rel="noopener noreferrer" className="button">Live Demo</a>
    </div>
  );
}