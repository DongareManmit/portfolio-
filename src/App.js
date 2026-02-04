import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Shield, Zap, Terminal, ChevronDown, Award, Briefcase, GraduationCap } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [terminalText, setTerminalText] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const fullTerminalText = "SYSTEM INITIALIZED... LOADING PORTFOLIO... WELCOME TO THE LAB";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullTerminalText.length) {
        setTerminalText(fullTerminalText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "CYBER GUARD",
      subtitle: "AI Threat Detection System",
      category: "Security Engineering",
      description: "An intelligent threat detection platform that processes network events in real-time, identifying anomalies and neutralizing threats before they breach perimeters.",
      impact: "Implemented robust security operations with AI-powered threat analysis for finance and education sectors.",
      tech: ["MERN Stack", "AI/ML", "Security Protocols", "Real-time Monitoring"],
      link: "https://cyber-guard-ai-e1d05f02.base44.app",
      color: "#FF3B3B",
      icon: Shield
    },
    {
      id: 2,
      title: "WEATHER INTEL",
      subtitle: "Cross-Platform Weather Application",
      category: "Full-Stack Development",
      description: "A collaborative weather intelligence platform built with a team of five, transforming raw meteorological data into actionable insights through intuitive visualization.",
      impact: "Clean, interactive UI with REST API integration and real-time weather data processing across web and mobile platforms.",
      tech: ["Flutter", "MERN Stack", "REST API", "Weather API", "Android Studio"],
      link: "https://github.com/DongareManmit/Weather-Application-using-Flutter",
      color: "#00D9FF",
      icon: Zap
    },
    {
      id: 3,
      title: "M.T.S PLATFORM",
      subtitle: "Enterprise UI/UX Redesign",
      category: "System Design",
      description: "Complete redesign of M.T.S Consultants' web platform, reimagining workflows and information architecture for maximum operational efficiency.",
      impact: "30% increase in operational efficiency through optimized layouts and interactive UI design.",
      tech: ["React", "Bootstrap", "UI/UX Design", "System Architecture"],
      link: "https://mtsconsultants.in",
      color: "#6C5CE7",
      icon: Code
    }
  ];

  const skills = [
    { name: "React.js", level: 90, category: "Frontend" },
    { name: "Node.js", level: 85, category: "Backend" },
    { name: "MongoDB", level: 82, category: "Database" },
    { name: "Express.js", level: 85, category: "Backend" },
    { name: "Flutter", level: 78, category: "Mobile" },
    { name: "REST API", level: 88, category: "Integration" },
    { name: "System Design", level: 80, category: "Architecture" },
    { name: "UI/UX Design", level: 85, category: "Design" },
  ];

  const certifications = [
    { name: "MS-CIT", issuer: "Pentasoft Academy", icon: Award },
    { name: "AWS Cloud", issuer: "Amazon Web Services", icon: Award },
    { name: "Data Analyst", issuer: "Tech Certification", icon: Award },
    { name: "Flutter Development", issuer: "Tech Certification", icon: Award },
  ];

  const timeline = [
    {
      year: "2024",
      title: "Web Developer",
      company: "M.T.S Consultants",
      type: "Professional",
      description: "Designed and implemented interactive UI, achieving 30% increase in operational efficiency. Led UI/UX transformation and system architecture improvements.",
      icon: Briefcase
    },
    {
      year: "2022 - Present",
      title: "B.Tech in IT Engineering",
      company: "St. John College of Engineering & Management",
      type: "Education",
      description: "Third-year student specializing in system design, security engineering, and full-stack development. Active in collaborative projects and emerging technologies.",
      icon: GraduationCap
    }
  ];

  return (
    <div className="portfolio">
      {/* Custom Cursor */}
      <div 
        className="custom-cursor"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* Matrix Background */}
      <div className="matrix-bg">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="matrix-column" style={{ left: `${i * 2}%`, animationDelay: `${i * 0.1}s` }}>
            {[...Array(20)].map((_, j) => (
              <span key={j}>{Math.random() > 0.5 ? '1' : '0'}</span>
            ))}
          </div>
        ))}
      </div>

      {/* Navigation */}
      <nav className="nav">
        <a href="#hero" className="nav-logo" onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} style={{ cursor: 'pointer', textDecoration: 'none' }}>
          <Terminal size={24} />
          <span className="glitch" data-text="MANMIT.DEV">MANMIT.DEV</span>
        </a>
        <div className="nav-links">
          <a href="#about" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
          }}>Origin Story</a>
          <a href="#projects" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
          }}>Case Studies</a>
          <a href="#skills" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' });
          }}>Arsenal</a>
          <a href="#contact" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
          }}>Collaborate</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="terminal-header">
          <div className="terminal-bar">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="terminal-title">system.manmit@dev:~$</span>
          </div>
          <div className="terminal-body">
            <p className="terminal-text">{terminalText}<span className="cursor-blink">_</span></p>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-tag">DIGITAL ARCHITECT • SECURITY ENGINEER • SYSTEMS DESIGNER</div>
          <h1 className="hero-title">
            <span className="line">Building Secure</span>
            <span className="line">Systems, One Line</span>
            <span className="line gradient-text">of Code at a Time</span>
          </h1>
          <p className="hero-subtitle">
            Full-Stack Developer specializing in MERN Stack, Flutter, and AI-powered security solutions. 
            Transforming complex problems into elegant, scalable architectures.
          </p>
          
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-number">30%</div>
              <div className="stat-label">Efficiency Boost</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3+</div>
              <div className="stat-label">Major Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4+</div>
              <div className="stat-label">Certifications</div>
            </div>
          </div>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore My Work
              <ChevronDown size={20} />
            </a>
            <a href="mailto:manmitdongare1@gmail.com" className="btn-secondary">
              <Mail size={20} />
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="grid-lines"></div>
          <div className="floating-code">
            <code>const skills = ['React', 'Node', 'MongoDB', 'Flutter'];</code>
            <code>function solve(problem) {'{'} return innovation; {'}'}</code>
            <code>while(learning) {'{'} build(); improve(); repeat(); {'}'}</code>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="section-header">
          <div className="section-tag">// ORIGIN_STORY.md</div>
          <h2 className="section-title">From Curiosity to Code</h2>
        </div>

        <div className="about-content">
          <div className="about-narrative">
            <div className="narrative-block">
              <div className="block-marker">01</div>
              <div className="block-content">
                <h3>The Spark</h3>
                <p>
                  It started with a simple question: <strong>"How do these systems actually work?"</strong> While most students 
                  were content knowing the 'what,' I was obsessed with the 'how' and 'why.' That curiosity led me from high school 
                  classrooms to the engineering labs of St. John College of Engineering and Management, where I transformed from 
                  an observer of technology into its architect.
                </p>
              </div>
            </div>

            <div className="narrative-block">
              <div className="block-marker">02</div>
              <div className="block-content">
                <h3>The Breakthrough</h3>
                <p>
                  My real-world baptism came at <strong>M.T.S Consultants</strong>. Faced with legacy systems that frustrated users 
                  and slowed operations, I didn't just redesign interfaces—I reimagined entire workflows. The result? A <strong>30% 
                  surge in operational efficiency</strong> and a revelation: great code isn't just about elegant syntax; it's about 
                  solving real human problems at scale.
                </p>
              </div>
            </div>

            <div className="narrative-block">
              <div className="block-marker">03</div>
              <div className="block-content">
                <h3>The Evolution</h3>
                <p>
                  Today, as a 3rd-year IT Engineering student, I operate at the intersection of three disciplines: 
                  <strong> System Architecture</strong> (designing scalable infrastructures), <strong>Security Engineering</strong> (building 
                  digital fortresses), and <strong>Full-Stack Development</strong> (translating complexity into intuitive experiences). 
                  My toolkit—MERN stack, Flutter, AI/ML integration—enables me to turn ambitious visions into production-ready realities.
                </p>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="code-window">
              <div className="code-header">
                <span className="file-name">developer.profile</span>
              </div>
              <div className="code-content">
                <pre>{`{
  "name": "Dongare Manmit",
  "role": "Digital Architect",
  "location": "Dahanu, Maharashtra",
  "education": {
    "degree": "B.Tech IT Engineering",
    "institution": "St. John College",
    "year": "Third Year",
    "focus": ["System Design", "Security", "AI"]
  },
  "philosophy": "Build systems that scale,
                 secure what matters,
                 solve real problems.",
  "currentFocus": [
    "AI-powered applications",
    "Security architecture",
    "Cross-platform development"
  ],
  "availability": "Open for collaboration"
}`}</pre>
              </div>
            </div>
          </div>

          <div className="about-cta" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <a href="#projects" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
            }}>
              See What I've Built →
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <div className="section-header">
          <div className="section-tag">// CASE_STUDIES.tsx</div>
          <h2 className="section-title">Where Problems Meet Solutions</h2>
          <p className="section-description">
            Every project is a story of challenges overcome, systems architected, and impact delivered.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ 
                animationDelay: `${index * 0.15}s`,
                '--accent-color': project.color 
              }}
            >
              <div className="project-header">
                <div className="project-icon" style={{ backgroundColor: project.color }}>
                  <project.icon size={32} />
                </div>
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
              </div>

              <div className="project-body">
                <p className="project-description">{project.description}</p>
                <div className="project-impact">
                  <strong>Impact:</strong> {project.impact}
                </div>
              </div>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link"
              >
                View Project <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">
        <div className="section-header">
          <div className="section-tag">// TECH_ARSENAL.json</div>
          <h2 className="section-title">Tools of the Trade</h2>
        </div>

        <div className="skills-container">
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="skill-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-fill" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <span className="skill-category">{skill.category}</span>
              </div>
            ))}
          </div>

          <div className="certifications">
            <h3>Certifications</h3>
            <div className="cert-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="cert-card">
                  <Award size={24} className="cert-icon" />
                  <div className="cert-info">
                    <div className="cert-name">{cert.name}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline">
        <div className="section-header">
          <div className="section-tag">// JOURNEY.log</div>
          <h2 className="section-title">The Path So Far</h2>
        </div>

        <div className="timeline-container">
          {timeline.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <item.icon size={24} />
              </div>
              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="section-header">
          <div className="section-tag">// CONNECT.init()</div>
          <h2 className="section-title">Let's Build Something</h2>
          <p className="section-description">
            Got a problem worth solving? Whether you're looking to build secure systems, optimize architectures, 
            or need a developer who codes with intention—let's start a conversation.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Currently Open For:</h3>
            <ul className="opportunities">
              <li>Freelance Development Projects</li>
              <li>Collaborative Research Opportunities</li>
              <li>Full-Stack Development Roles</li>
              <li>System Architecture Consulting</li>
            </ul>

            <div className="contact-methods">
              <a href="mailto:manmitdongare1@gmail.com" className="contact-card">
                <Mail size={24} />
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">manmitdongare1@gmail.com</div>
                </div>
              </a>

              <a href="tel:+917420015521" className="contact-card">
                <Phone size={24} />
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">+91 7420015521</div>
                </div>
              </a>

              <div className="contact-card">
                <MapPin size={24} />
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">Dahanu, Palghar, Maharashtra</div>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/DongareManmit" target="_blank" rel="noopener noreferrer" className="social-btn">
                <Github size={20} />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/manmit-dongare" target="_blank" rel="noopener noreferrer" className="social-btn">
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-cta">
            <div className="cta-box">
              <h3>Ready to Collaborate?</h3>
              <p>The best solutions come from great conversations. Let's start one.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="mailto:manmitdongare1@gmail.com" className="btn-primary">
                  Start a Conversation
                  <Mail size={20} />
                </a>
                <a 
                  href="/Manmit_Resume.pdf" 
                  download="Dongare_Manmit_Resume.pdf"
                  className="btn-secondary"
                  style={{ 
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s',
                    border: '2px solid',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--text-primary)'
                  }}
                >
                  Download Resume
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          className="scroll-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <ChevronDown size={24} style={{ transform: 'rotate(180deg)' }} />
        </button>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-tagline">
            Built with React • Fueled by Curiosity • Secured by Design
          </p>
          <p className="footer-copyright">
            © 2026 Dongare Manmit - Digital Architect & System Designer
          </p>
        </div>
      </footer>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --bg-primary: #0A0E27;
          --bg-secondary: #1A1F3A;
          --bg-tertiary: #252B47;
          --accent-primary: #00D9FF;
          --accent-secondary: #6C5CE7;
          --accent-danger: #FF3B3B;
          --text-primary: #E8E8E8;
          --text-secondary: #A0A0A0;
          --text-muted: #6B7280;
        }

        .portfolio {
          background: var(--bg-primary);
          color: var(--text-primary);
          min-height: 100vh;
          font-family: 'JetBrains Mono', 'Courier New', monospace;
          overflow-x: hidden;
          position: relative;
        }

        /* Custom Cursor */
        .custom-cursor {
          width: 20px;
          height: 20px;
          border: 2px solid var(--accent-primary);
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s;
          mix-blend-mode: difference;
        }

        /* Matrix Background */
        .matrix-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          opacity: 0.03;
          z-index: 0;
        }

        .matrix-column {
          position: absolute;
          top: -100%;
          width: 20px;
          height: 100%;
          animation: matrix-fall 15s linear infinite;
          font-size: 14px;
          color: var(--accent-primary);
        }

        @keyframes matrix-fall {
          to { top: 100%; }
        }

        /* Navigation */
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 3rem;
          background: rgba(10, 14, 39, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 217, 255, 0.1);
          z-index: 1000;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .glitch {
          position: relative;
          animation: glitch 3s infinite;
        }

        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0.8;
        }

        .glitch::before {
          animation: glitch-1 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse infinite;
          color: #00ff00;
          z-index: -1;
        }

        .glitch::after {
          animation: glitch-2 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
          color: #ff00ff;
          z-index: -2;
        }

        @keyframes glitch-1 {
          0%, 100% { transform: translate(0); }
          33% { transform: translate(-2px, 2px); }
          66% { transform: translate(2px, -2px); }
        }

        @keyframes glitch-2 {
          0%, 100% { transform: translate(0); }
          33% { transform: translate(2px, -2px); }
          66% { transform: translate(-2px, 2px); }
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: all 0.3s;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-primary);
          transition: width 0.3s;
        }

        .nav-links a:hover {
          color: var(--accent-primary);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 8rem 3rem 4rem;
          position: relative;
          z-index: 1;
        }

        .terminal-header {
          width: 100%;
          max-width: 800px;
          margin-bottom: 3rem;
          animation: slideDown 0.8s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .terminal-bar {
          background: var(--bg-secondary);
          border: 1px solid rgba(0, 217, 255, 0.2);
          border-bottom: none;
          padding: 0.75rem 1rem;
          border-radius: 8px 8px 0 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .dot.red { background: #FF5F56; }
        .dot.yellow { background: #FFBD2E; }
        .dot.green { background: #27C93F; }

        .terminal-title {
          margin-left: auto;
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .terminal-body {
          background: #000;
          border: 1px solid rgba(0, 217, 255, 0.2);
          border-top: none;
          padding: 1.5rem;
          border-radius: 0 0 8px 8px;
          font-family: 'JetBrains Mono', monospace;
        }

        .terminal-text {
          color: #00ff00;
          font-size: 0.875rem;
        }

        .cursor-blink {
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-content {
          text-align: center;
          max-width: 900px;
        }

        .hero-tag {
          font-size: 0.75rem;
          letter-spacing: 3px;
          color: var(--accent-primary);
          margin-bottom: 1.5rem;
          animation: fadeIn 1s ease-out 0.3s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-title {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }

        .hero-title .line {
          display: block;
          animation: slideUp 0.8s ease-out both;
        }

        .hero-title .line:nth-child(1) { animation-delay: 0.4s; }
        .hero-title .line:nth-child(2) { animation-delay: 0.6s; }
        .hero-title .line:nth-child(3) { animation-delay: 0.8s; }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
          animation: fadeIn 1s ease-out 1s both;
        }

        .hero-stats {
          display: flex;
          gap: 2rem;
          justify-content: center;
          margin-bottom: 3rem;
          animation: fadeIn 1s ease-out 1.2s both;
        }

        .stat-card {
          background: var(--bg-secondary);
          border: 1px solid rgba(0, 217, 255, 0.2);
          padding: 1.5rem 2rem;
          border-radius: 8px;
          transition: all 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-primary);
          box-shadow: 0 10px 30px rgba(0, 217, 255, 0.2);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--accent-primary);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          animation: fadeIn 1s ease-out 1.4s both;
        }

        .btn-primary,
        .btn-secondary {
          padding: 1rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
          border: 2px solid;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .btn-primary {
          background: var(--accent-primary);
          color: #000;
          border-color: var(--accent-primary);
        }

        .btn-primary:hover {
          background: transparent;
          color: var(--accent-primary);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
        }

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border-color: var(--text-primary);
        }

        .btn-secondary:hover {
          background: var(--text-primary);
          color: #000;
          transform: translateY(-2px);
        }

        .hero-decoration {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 1200px;
        }

        .floating-code {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          opacity: 0.3;
        }

        .floating-code code {
          font-size: 0.75rem;
          color: var(--accent-primary);
          background: rgba(0, 217, 255, 0.05);
          padding: 0.5rem 1rem;
          border-radius: 4px;
          border: 1px solid rgba(0, 217, 255, 0.1);
        }

        /* About Section */
        .about {
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-tag {
          font-size: 0.875rem;
          color: var(--accent-secondary);
          margin-bottom: 1rem;
          font-family: 'JetBrains Mono', monospace;
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .section-description {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 700px;
          margin: 0 auto;
        }

        .about-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .about-narrative {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .narrative-block {
          display: flex;
          gap: 2rem;
          animation: slideInLeft 0.8s ease-out both;
        }

        .narrative-block:nth-child(1) { animation-delay: 0.2s; }
        .narrative-block:nth-child(2) { animation-delay: 0.4s; }
        .narrative-block:nth-child(3) { animation-delay: 0.6s; }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .block-marker {
          font-size: 3rem;
          font-weight: 800;
          color: var(--accent-primary);
          opacity: 0.2;
          line-height: 1;
        }

        .block-content h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--accent-primary);
        }

        .block-content p {
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .block-content strong {
          color: var(--text-primary);
        }

        .about-visual {
          animation: slideInRight 0.8s ease-out 0.4s both;
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .code-window {
          background: #000;
          border: 1px solid rgba(0, 217, 255, 0.2);
          border-radius: 8px;
          overflow: hidden;
          position: sticky;
          top: 100px;
        }

        .code-header {
          background: var(--bg-secondary);
          padding: 0.75rem 1rem;
          border-bottom: 1px solid rgba(0, 217, 255, 0.2);
        }

        .file-name {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .code-content {
          padding: 1.5rem;
          font-size: 0.75rem;
          line-height: 1.8;
        }

        .code-content pre {
          color: #00ff00;
        }

        /* Projects Section */
        .projects {
          padding: 6rem 3rem;
          background: var(--bg-secondary);
          position: relative;
          z-index: 1;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .project-card {
          background: var(--bg-primary);
          border: 2px solid transparent;
          border-radius: 12px;
          padding: 2rem;
          transition: all 0.4s;
          animation: fadeInUp 0.8s ease-out both;
          position: relative;
          overflow: hidden;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--accent-color);
          transform: scaleX(0);
          transition: transform 0.4s;
        }

        .project-card:hover {
          border-color: var(--accent-color);
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-header {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .project-icon {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
        }

        .project-meta {
          flex: 1;
        }

        .project-category {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .project-title {
          font-size: 1.5rem;
          margin: 0.5rem 0 0.25rem;
          font-weight: 800;
        }

        .project-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .project-body {
          margin-bottom: 1.5rem;
        }

        .project-description {
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .project-impact {
          padding: 1rem;
          background: rgba(0, 217, 255, 0.05);
          border-left: 3px solid var(--accent-primary);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .project-impact strong {
          color: var(--accent-primary);
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          font-size: 0.75rem;
          padding: 0.4rem 0.8rem;
          background: var(--bg-tertiary);
          border-radius: 4px;
          color: var(--text-secondary);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--accent-primary);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 600;
          transition: all 0.3s;
        }

        .project-link:hover {
          gap: 1rem;
        }

        /* Skills Section */
        .skills {
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }

        .skills-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .skill-card {
          background: var(--bg-secondary);
          border: 1px solid rgba(0, 217, 255, 0.1);
          border-radius: 8px;
          padding: 1.5rem;
          transition: all 0.3s;
          animation: fadeInUp 0.6s ease-out both;
        }

        .skill-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-5px);
        }

        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .skill-name {
          font-size: 1rem;
          font-weight: 600;
        }

        .skill-level {
          font-size: 0.875rem;
          color: var(--accent-primary);
          font-weight: 700;
        }

        .skill-bar {
          height: 8px;
          background: var(--bg-tertiary);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .skill-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
          border-radius: 4px;
          transition: width 1s ease-out;
        }

        .skill-category {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .certifications {
          margin-top: 4rem;
        }

        .certifications h3 {
          font-size: 2rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .cert-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-secondary);
          border: 1px solid rgba(108, 92, 231, 0.2);
          border-radius: 8px;
          padding: 1.5rem;
          transition: all 0.3s;
        }

        .cert-card:hover {
          border-color: var(--accent-secondary);
          transform: translateY(-5px);
        }

        .cert-icon {
          color: var(--accent-secondary);
        }

        .cert-name {
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .cert-issuer {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Timeline Section */
        .timeline {
          padding: 6rem 3rem;
          background: var(--bg-secondary);
          position: relative;
          z-index: 1;
        }

        .timeline-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
        }

        .timeline-container::before {
          content: '';
          position: absolute;
          left: 30px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, var(--accent-primary), var(--accent-secondary));
        }

        .timeline-item {
          display: flex;
          gap: 2rem;
          margin-bottom: 3rem;
          position: relative;
          animation: fadeInUp 0.8s ease-out both;
        }

        .timeline-item:nth-child(1) { animation-delay: 0.2s; }
        .timeline-item:nth-child(2) { animation-delay: 0.4s; }

        .timeline-marker {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 3px solid var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
        }

        .timeline-content {
          flex: 1;
          background: var(--bg-primary);
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid rgba(0, 217, 255, 0.1);
        }

        .timeline-year {
          font-size: 0.875rem;
          color: var(--accent-primary);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .timeline-title {
          font-size: 1.5rem;
          margin: 0.5rem 0;
        }

        .timeline-company {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .timeline-description {
          line-height: 1.7;
          color: var(--text-secondary);
        }

        /* Contact Section */
        .contact {
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .contact-info h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .opportunities {
          list-style: none;
          margin-bottom: 3rem;
        }

        .opportunities li {
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          position: relative;
          padding-left: 1.5rem;
        }

        .opportunities li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--accent-primary);
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-secondary);
          border: 1px solid rgba(0, 217, 255, 0.1);
          border-radius: 8px;
          padding: 1.5rem;
          text-decoration: none;
          color: inherit;
          transition: all 0.3s;
        }

        .contact-card:hover {
          border-color: var(--accent-primary);
          transform: translateX(10px);
        }

        .contact-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.25rem;
        }

        .contact-value {
          color: var(--text-primary);
          font-weight: 600;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: var(--bg-secondary);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: var(--text-primary);
          text-decoration: none;
          transition: all 0.3s;
          font-size: 0.875rem;
        }

        .social-btn:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
          transform: translateY(-2px);
        }

        .contact-cta {
          display: flex;
          align-items: center;
        }

        .cta-box {
          background: var(--bg-secondary);
          border: 2px solid var(--accent-primary);
          border-radius: 12px;
          padding: 3rem;
          text-align: center;
        }

        .cta-box h3 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .cta-box p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.7;
        }

        /* Footer */
        .footer {
          padding: 3rem;
          background: var(--bg-secondary);
          border-top: 1px solid rgba(0, 217, 255, 0.1);
          text-align: center;
        }

        .footer-tagline {
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .footer-copyright {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        /* Scroll to Top Button */
        .scroll-to-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 50px;
          height: 50px;
          background: var(--accent-primary);
          border: none;
          border-radius: 50%;
          color: #000;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(0, 217, 255, 0.4);
          transition: all 0.3s;
          z-index: 999;
          animation: fadeInUp 0.3s ease-out;
        }

        .scroll-to-top:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 217, 255, 0.6);
        }

        .scroll-to-top:active {
          transform: translateY(-2px);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .nav {
            padding: 1rem 1.5rem;
          }

          .nav-links {
            display: none;
          }

          .hero {
            padding: 6rem 1.5rem 3rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-stats {
            flex-direction: column;
            gap: 1rem;
          }

          .hero-cta {
            flex-direction: column;
          }

          .about-content {
            grid-template-columns: 1fr;
          }

          .code-window {
            position: relative;
            top: 0;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }

          .timeline-container::before {
            left: 20px;
          }

          .timeline-marker {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;