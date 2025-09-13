function Projects() {
  const projects = [
    {
      title: "Women Safety App",
      description: "Real-time location sharing, SOS button, emergency messaging, and live GPS tracking.",
      tech: "HTML, CSS, JavaScript, MySQL",
    },
    {
      title: "Climate Crusader",
      description: "AI-based predictive model for analyzing climate data and weather patterns.",
      tech: "Python, Pandas, Numpy, Random Forest",
    },
    {
      title: "Synergic Calculator",
      description: "Multi-functional calculator with desktop (Tkinter) and web (Flask) interfaces.",
      tech: "HTML, CSS, Python",
    },
  ]

  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((proj, i) => (
        <div key={i} className="project-card">
          <h3>{proj.title}</h3>
          <p>{proj.description}</p>
          <small>{proj.tech}</small>
        </div>
      ))}
    </section>
  )
}
export default Projects
