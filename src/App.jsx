import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Cpu, Globe2, Sparkles, ExternalLink, Youtube, GraduationCap, Trophy,
  Layers3, Terminal, Send
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'GramAI',
    type: 'AI · SOCIAL IMPACT · WEB',
    description: 'An AI-powered rural empowerment platform focused on multilingual assistance and access to verified government information.',
    tags: ['React', 'AI', 'Multilingual'],
    link: 'https://gram-ai-ai-rural-platform.vercel.app',
    accent: 'red'
  },
  {
    number: '02',
    name: 'SUBCOUNT',
    type: 'WEB APP · DATA VISUALIZATION',
    description: 'A YouTube subscriber tracking dashboard with channel comparisons, history, and growth visualizations.',
    tags: ['JavaScript', 'Supabase', 'YouTube API'],
    link: 'https://youtube-live-subscriber-counter-app.vercel.app',
    accent: 'pink'
  },
  {
    number: '03',
    name: 'Script Wars Builds',
    type: 'HACKATHON · FRONTEND',
    description: 'A collection of focused frontend challenges built with vanilla HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/ajay-s007',
    accent: 'orange'
  }
];

const skills = [
  { name: 'HTML & CSS', level: 'Web foundations', icon: Globe2 },
  { name: 'JavaScript', level: 'Interactive interfaces', icon: Code2 },
  { name: 'React', level: 'Frontend development', icon: Layers3 },
  { name: 'AI tools', level: 'AI-assisted building', icon: Cpu },
  { name: 'Git & GitHub', level: 'Version control', icon: Github },
  { name: 'Problem solving', level: 'Learning by building', icon: Terminal }
];

function Orb() {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.13;
      mesh.current.rotation.y += delta * 0.22;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.7}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial color="#ff254f" emissive="#650019" emissiveIntensity={0.75}
          roughness={0.18} metalness={0.72} distort={0.32} speed={2.2} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 3, 4]} intensity={35} color="#ff3159" />
        <pointLight position={[-4, -2, 1]} intensity={12} color="#7c102b" />
        <Suspense fallback={null}>
          <Stars radius={35} depth={18} count={850} factor={2.2} saturation={0} fade speed={0.35} />
          <Orb />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35}
          minPolarAngle={Math.PI / 2.6} maxPolarAngle={Math.PI / 1.7} />
      </Canvas>
    </div>
  );
}

function SectionTitle({ eyebrow, title, number }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{number} / {eyebrow}</span>
      <h2>{title}<span className="red-dot">.</span></h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ['About', 'Projects', 'Skills', 'Journey', 'Contact'];
  const closeMenu = () => setMenuOpen(false);

  const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="app-shell">
      <div className="noise" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A<span>.</span></span><span>AJAY S</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map((item, i) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}><span>0{i + 1}</span>{item}</a>)}
          <a className="nav-cta" href="mailto:sajay2a0@gmail.com">LET'S TALK <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={reveal}>
              <div className="availability"><span className="pulse" /> OPEN TO LEARNING & OPPORTUNITIES</div>
              <p className="hero-kicker">COMPUTER SCIENCE ENGINEERING STUDENT</p>
              <h1>Building digital<br /><span className="outline-text">experiences</span><br />with purpose<span className="red-dot">.</span></h1>
              <p className="hero-description">I'm <strong>Ajay S</strong> — an aspiring software developer exploring web development, AI, and ideas that create real-world impact.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
                <a className="button button-ghost" href="#contact">GET IN TOUCH <ArrowDown size={15} /></a>
              </div>
              <div className="hero-meta"><span>BASED IN TAMIL NADU, INDIA</span><span className="meta-line" /><span>2026 — PRESENT</span></div>
            </motion.div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="orb-frame"><Scene /><div className="orb-label"><span>INTERACTIVE 3D</span><span className="live-dot" /></div></div>
            <div className="floating-tag tag-one"><Code2 size={15} /> CREATIVE CODE</div>
            <div className="floating-tag tag-two"><Sparkles size={15} /> BUILT TO EXPLORE</div>
            <div className="visual-index">FIG. 001 — DIGITAL SELF</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
        </section>

        <section className="intro-strip">
          <span>CURIOUS BY NATURE</span><b>✳</b><span>BUILDER BY CHOICE</span><b>✳</b><span>ALWAYS LEARNING</span><b>✳</b><span>FOCUSED ON IMPACT</span>
        </section>

        <section className="section about-section" id="about">
          <SectionTitle number="01" eyebrow="THE PERSON" title="A little about me" />
          <div className="about-grid">
            <motion.div className="about-lead" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <p className="big-copy">I turn curiosity into <span>things you can use.</span></p>
              <p>I'm a second-year Computer Science Engineering student at Mahendra College of Engineering, Salem. I enjoy learning by building projects, experimenting with technology, and solving practical problems.</p>
              <p>My current interests include frontend development, AI-powered applications, and creating accessible digital experiences.</p>
              <a className="text-link" href="https://github.com/ajay-s007" target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={15} /></a>
            </motion.div>
            <div className="about-card">
              <div className="card-top"><span>PROFILE.SYS</span><span>● ● ●</span></div>
              <div className="profile-monogram">A<span>.</span></div>
              <h3>AJAY S</h3>
              <p>ASPIRING SOFTWARE DEVELOPER</p>
              <div className="profile-divider" />
              <div className="profile-row"><span>EDUCATION</span><b>BE · COMPUTER SCIENCE</b></div>
              <div className="profile-row"><span>COLLEGE</span><b>MAHENDRA COLLEGE OF ENGINEERING</b></div>
              <div className="profile-row"><span>LOCATION</span><b>SALEM, TAMIL NADU</b></div>
              <div className="profile-row"><span>FOCUS</span><b>WEB · AI · SOFTWARE</b></div>
              <div className="card-bottom"><span>STATUS: LEARNING / BUILDING</span><span className="live-dot" /></div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <SectionTitle number="02" eyebrow="SELECTED WORK" title="Things I've built" />
          <div className="section-intro"><p>A few experiments, ideas, and projects shaped by curiosity.</p><span>03 PROJECTS</span></div>
          <div className="project-list">
            {projects.map((project, i) => (
              <motion.article className={`project-card ${project.accent}`} key={project.name}
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
                <div className="project-number">{project.number}</div>
                <div className="project-main"><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight /></a>
                <div className="project-glow" />
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionTitle number="03" eyebrow="MY TOOLKIT" title="Skills & interests" />
          <p className="section-subtitle">Technologies I'm learning and using to bring ideas to life.</p>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return <motion.div className="skill-card" key={skill.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * 0.06 }}>
                <Icon size={22} /><div><h3>{skill.name}</h3><p>{skill.level}</p></div><span>0{i + 1}</span>
              </motion.div>;
            })}
          </div>
          <div className="learning-note"><Sparkles size={18} /><span>Always learning. This toolkit grows with every project.</span></div>
        </section>

        <section className="section journey-section" id="journey">
          <SectionTitle number="04" eyebrow="THE JOURNEY" title="Learning by doing" />
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-year">2025 — 2029</span><div><h3>BE · Computer Science Engineering</h3><p>Mahendra College of Engineering · Salem, Tamil Nadu</p><span className="timeline-label">CURRENT EDUCATION</span></div></div>
            <div className="timeline-item"><span className="timeline-year">2026</span><div><h3>Hackathons & project building</h3><p>Exploring rapid prototyping, frontend challenges, and AI-powered ideas through hands-on builds.</p><span className="timeline-label">BUILD · TEST · IMPROVE</span></div></div>
            <div className="timeline-item"><span className="timeline-year">ONGOING</span><div><h3>Growing as a developer</h3><p>Practicing web technologies, learning new tools, and turning concepts into working projects.</p><span className="timeline-label">NEXT CHAPTER</span></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <span className="eyebrow">05 / HAVE AN IDEA?</span>
          <h2>Let's make<br /><span>something matter.</span></h2>
          <p>Have a project, opportunity, or just want to connect? My inbox is open.</p>
          <a className="button button-primary contact-button" href="mailto:sajay2a0@gmail.com">SAY HELLO <Send size={16} /></a>
          <div className="social-links">
            <a href="https://github.com/ajay-s007" target="_blank" rel="noreferrer"><Github size={17} /> GITHUB <ExternalLink size={12} /></a>
            <a href="https://www.linkedin.com/in/ajay-s-68b655417/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LINKEDIN <ExternalLink size={12} /></a>
            <a href="https://www.youtube.com/@AJAYTRUTHX" target="_blank" rel="noreferrer"><Youtube size={17} /> YOUTUBE <ExternalLink size={12} /></a>
            <a href="mailto:sajay2a0@gmail.com"><Mail size={17} /> EMAIL <ExternalLink size={12} /></a>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>AJAY S</span></a><span>DESIGNED & BUILT WITH CURIOSITY.</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 AJAY S</span></footer>
    </div>
  );
}

export default App;
