import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Layout, Smartphone, Server } from 'lucide-react'
import './index.css'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app">
      <div className="bg-glow"></div>
      
      <header className="header">
        <div className="container">
          <div className="logo">SB.</div>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="footer relative z-10">
        <div className="container">
          <p>© {new Date().getFullYear()} Sushant Bari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
