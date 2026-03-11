import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2>About Me</h2>
          
          <div className="card" style={{ marginTop: '2rem' }}>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              I am currently pursuing a Bachelor of Technology in Computer Science at Vishwakarma Institute of Technology Pune, maintaining an impressive CGPA of 9.4/10.0 (Expected Feb 2026).
            </p>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              My technical journey involves building secure scalable backends, immersive frontend applications, and mobile apps. I also focus on leveraging AI and Computer Vision in building robust, modern solutions. 
              With a foundation in clean architecture and performant systems, I strive to write code that's both human-readable and highly efficient.
            </p>
            
            <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '0.5rem', marginTop: '2rem', borderLeft: '4px solid var(--accent-purple)' }}>
              <h3 style={{ marginBottom: '0.5rem', color: 'white' }}>Publications</h3>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Sign Language Recognition: A Real-Time Solution for Inclusive Communication</li>
                <li>Pattern-Based Analysis of Stock Movements Using Candlestick Charting Techniques</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
