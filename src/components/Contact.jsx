import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2>Get In Touch</h2>
          
          <div className="contact-grid" style={{ marginTop: '3rem' }}>
            <div className="contact-info">
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Email</h4>
                  <a href="mailto:sushant.bari24@vit.edu" style={{ color: 'var(--text-secondary)' }}>
                    sushant.bari24@vit.edu
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Location</h4>
                  <span style={{ color: 'var(--text-secondary)' }}>Pune, Maharashtra, India</span>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/sushant-bari-66185a371" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
                    Sushant Bari
                  </a>
                </div>
              </div>

               <div className="contact-item">
                <div className="contact-icon">
                  <Github size={24} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>GitHub</h4>
                  <a href="https://github.com/Yog964" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
                    Yog964
                  </a>
                </div>
              </div>
            </div>
            
            <motion.form 
              className="card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', fontFamily: 'var(--font-family)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Your Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', fontFamily: 'var(--font-family)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Hello Sushant..."
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', fontFamily: 'var(--font-family)', resize: 'vertical' }}
                ></textarea>
              </div>
              <button className="btn btn-primary" style={{ justifyContent: 'center' }}>
                Send Message
              </button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
