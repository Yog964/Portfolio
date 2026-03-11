import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "Dart"]
  },
  {
    category: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Express.js", "FastAPI", "Flask", "Pandas", "OpenCV", "MediaPipe", "SQLAlchemy", "Framer Motion"]
  },
  {
    category: "Databases & Cloud",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Supabase"]
  },
  {
    category: "Technologies & DevOps",
    items: ["HTML", "CSS", "Flutter", "GitHub", "Postman", "REST APIs", "JWT", "Bcrypt"]
  }
];

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2>Technical Skills</h2>
          
          <div className="skills-grid" style={{ marginTop: '3rem' }}>
            {skillsData.map((skillGroup, index) => (
              <motion.div 
                key={index}
                className="card skill-category"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3>{skillGroup.category}</h3>
                <div className="skill-list">
                  {skillGroup.items.map((item, i) => (
                    <span key={i} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
