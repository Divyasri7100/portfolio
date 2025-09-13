function Skills() {
  const skills = ["Java", "Python", "C", "HTML", "CSS", "JavaScript", "React", "Node.js", "MySQL", "Git/GitHub", "Figma"]
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => <li key={index}>{skill}</li>)}
      </ul>
    </section>
  )
}
export default Skills
