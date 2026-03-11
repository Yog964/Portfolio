import { motion } from 'framer-motion';

const projects = [
  {
    title: "AI-Driven Civic Issue Management Platform",
    date: "October 2025",
    description: [
      "Developed an AI-driven civic issue management platform with a Flutter mobile app for citizens and a React web dashboard for administrators.",
      "Integrated AI models for complaint categorization and severity prediction, enabling automatic routing.",
      "Implemented location-aware reporting and interactive map-based analytics dashboards using React-Leaflet and Recharts."
    ],
    tools: ["Python", "FastAPI", "React.js", "Flutter", "PostgreSQL", "Supabase", "React-Leaflet", "Recharts"]
  },
  {
    title: "Competitive Exam Practice & Reasoning Platform",
    date: "May 2025",
    description: [
      "Designed and developed a scalable web platform for competitive exam preparation and reasoning practice.",
      "Implemented a Node.js/Express backend with a React frontend to manage quizzes, user sessions, and progress tracking.",
      "Built real-time state persistence mechanisms for timers and question navigation, enabling concurrent efficient handling."
    ],
    tools: ["React.js", "Node.js", "Express.js", "REST APIs", "MongoDB"]
  },
  {
    title: "Sign Language Recognition System",
    date: "January 2025",
    description: [
      "Developed a real-time sign language recognition system using computer vision and machine learning.",
      "Built a custom video dataset and implemented hand-landmark detection with MediaPipe and OpenCV.",
      "Trained a Random Forest model for gesture classification and deployed live predictions through a Flask-based interface."
    ],
    tools: ["Python", "OpenCV", "MediaPipe", "Scikit-learn", "Flask", "React js"]
  },
  {
    title: "Data Migration Framework",
    date: "Relevant Experience",
    description: [
      "Developed a structured data migration framework to transition legacy MS Access databases to MySQL server environments.",
      "Implemented schema mapping and automated data type translation.",
      "Built a robust ETL pipeline using Python libraries to enable reliable extraction, transformation, and loading of large datasets."
    ],
    tools: ["Python", "MySQL", "MS Access", "Pandas", "SQLAlchemy", "PyODBC"]
  }
];

const Projects = () => {
  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2>Featured Projects</h2>
          
          <div className="projects-grid" style={{ marginTop: '3rem' }}>
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                className="card project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="project-title">{project.title}</div>
                <div className="project-date">{project.date}</div>
                <div className="project-desc">
                  <ul>
                    {project.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-tools">
                  {project.tools.map((tool, i) => (
                    <span key={i} className="project-tool">{tool}</span>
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

export default Projects;
