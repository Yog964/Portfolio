import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="section hero" id="home">
      <div className="container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-subtitle">
            <span role="img" aria-label="wave">👋</span> Hi there, I am
          </div>
          <h1>Sushant Bari</h1>
          <h2>Full Stack Software Engineer</h2>
          <p>
            I build fast, beautiful, and accessible digital experiences. Passionate about 
            crafting solid backend architectures and engaging frontend interfaces with a deep understanding of Computer Vision and AI.
          </p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="https://github.com/Yog964" target="_blank" rel="noreferrer" className="btn btn-outline" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/sushant-bari-66185a371" target="_blank" rel="noreferrer" className="btn btn-outline" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="mailto:sushant.bari24@vit.edu" className="btn btn-outline" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
