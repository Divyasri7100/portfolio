import { motion } from "framer-motion"

function About() {
  return (
    <motion.section 
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>About Me</h2>
      <p>
        I’m an aspiring Software Developer with strong foundations in Java, Python, C, 
        and full-stack web development. Passionate about problem-solving, teamwork, 
        and continuous learning.
      </p>
    </motion.section>
  )
}
export default About
