
import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ArrowDown,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  ArrowUpRight,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  BrainCircuit,
  Monitor,
  Server,
  Database,
  Wrench,
  MapPin,
  CalendarDays
} from 'lucide-react';

import Scene from './components/Scene';
import { skills, projects, education } from './data';

const links = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Education',
  'Certifications',
  'Contact'
];

function Heading({ eyebrow, title, desc }) {
  return (
    <div className="heading">
      <small>{eyebrow}</small>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a className="logo" href="#home">
        SA<span>.ALI</span>
      </a>

      <nav className={open ? 'open' : ''}>
        {links.map((x) => (
          <a
            key={x}
            href={'#' + x.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {x}
          </a>
        ))}
      </nav>

      <a className="talk" href="#contact">
        Let's Talk ↗
      </a>

      <button
        className="hamb"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero wrap">
      <div className="hero-copy">
        <small className="eyebrow">● HELLO, I'M</small>

        <h1>
          Shaik Sharooq <em>Ali</em>
        </h1>

        <h3>
          Full Stack Developer <i>&</i> AI Enthusiast
        </h3>

        <p>
          I build modern web applications and intelligent AI-powered
          solutions. Passionate about creating interactive, user-friendly
          and impactful digital experiences.
        </p>

        <div className="actions">
          <a className="primary" href="#projects">
            View Projects <ArrowDown size={16} />
          </a>

          <a
            className="secondary"
            href="/resume.pdf"
            download="Shaik_Sharooq_Ali_Resume.pdf"
          >
            Download Resume <Download size={16} />
          </a>
        </div>

        <div className="social">
          <a
            href="https://github.com/sharooq599"
            target="_blank"
            rel="noreferrer"
          >
            <Github />
          </a>

          <a
            href="https://www.linkedin.com/in/shaik-sharooq-ali/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin />
          </a>

          <span>✦ Building the future, one project at a time</span>
        </div>
      </div>

      <small className="side-label">01 / DEVELOPER PORTFOLIO</small>

      <a className="scroll" href="#about">
        — Scroll to explore
      </a>
    </section>
  );
}

function About() {
  const cards = [
    [GraduationCap, 'Education', 'MCA Graduate · 2026'],
    [Code2, 'Development', 'React, JavaScript & Python'],
    [
      BriefcaseBusiness,
      'Experience',
      '6 Months Web Development Internship'
    ],
    [BrainCircuit, 'Interests', 'Full Stack Development & AI']
  ];

  return (
    <section id="about" className="section wrap">
      <Heading
        eyebrow="GET TO KNOW ME"
        title="About Me"
        desc="A little about my journey, interests and the way I approach building technology."
      />

      <div className="about-grid">
        <div>
          <h3>
            Passionate developer creating{' '}
            <em>modern digital solutions.</em>
          </h3>

          <p>
            I'm an MCA graduate with a strong interest in full-stack
            development and Artificial Intelligence. I enjoy building
            responsive web applications using React, JavaScript, HTML
            and CSS.
          </p>

          <p>
            I also work with Python, FastAPI, LangChain and Generative AI
            concepts to explore intelligent applications, document research
            and practical AI-powered workflows.
          </p>

          <p>
            My goal is to keep learning, solve meaningful problems and
            create useful experiences for people.
          </p>

          <div className="stats">
            <b>
              8.0 / 10
              <small>MCA aggregate CGPA · 2026</small>
            </b>

            <b>
              9.19 / 10
              <small>B.Sc MPCS CGPA · 2024</small>
            </b>
          </div>
        </div>

        <div className="about-right">
          <div className="orb">
            <span>SA</span>
          </div>

          <div className="highlights">
            {cards.map(([Icon, title, txt]) => (
              <article key={title}>
                <Icon />
                <b>{title}</b>
                <small>{txt}</small>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const icons = [
    Code2,
    Monitor,
    Server,
    Database,
    BrainCircuit,
    Wrench
  ];

  return (
    <section id="skills" className="section wrap">
      <Heading
        eyebrow="MY TECHNICAL EXPERTISE"
        title="My Skills"
        desc="My technical expertise spans full-stack development, backend engineering, databases and Generative AI."
      />

      <div className="skill-grid">
        {skills.map((s, i) => {
          const I = icons[i];

          return (
            <article className="skill" key={s.title}>
              <div>
                {I && <I />}
                <small>0{i + 1}</small>
              </div>

              <h3>{s.title}</h3>

              <p>
                {s.items.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProjectArt({ kind }) {
  return (
    <div className={'project-art ' + kind}>
      <div className="art-head">
        <b>
          {kind === 'career'
            ? '✦ CareerPilot AI'
            : '▣ DocResearch RAG'}
        </b>

        <small>
          {kind === 'career' ? 'AI CAREER COMPANION' : 'RAG + GENAI'}
        </small>
      </div>

      {kind === 'career' ? (
        <div className="dash">
          <aside>
            ▣
            <br />
            ⌕
            <br />
            ▤
            <br />
            ✦
          </aside>

          <div>
            <h4>Build your next career move.</h4>

            <p>
              Resume insights · Job matches · Interview prep
            </p>

            <div className="tiles">
              <span>
                ◎<b>Resume analysis</b>
              </span>

              <span>
                ⌕<b>Job matching</b>
              </span>

              <span>
                ✧<b>Interview prep</b>
              </span>
            </div>

            <div className="bars">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      ) : (
        <div className="rag">
          <div className="docs">
            <i />
            <i />
            <i />
          </div>

          <div className="answer">
            <small>ASK YOUR DOCUMENTS</small>

            <b>Find answers grounded in your sources.</b>

            <hr />

            <p>Source-backed response · Citations</p>
          </div>
        </div>
      )}

      <small className="art-foot">
        {kind === 'career'
          ? 'CAREER GUIDANCE POWERED BY AI'
          : 'UPLOAD → INDEX → RETRIEVE → ANSWER'}
      </small>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section wrap">
      <Heading
        eyebrow="MY RECENT WORK"
        title="Featured Projects"
        desc="A selection of projects where I apply full-stack development, artificial intelligence and modern technologies to solve practical problems."
      />

      <div className="projects">
        {projects.map((p) => (
          <article className="project" key={p.n}>
            <ProjectArt kind={p.kind} />

            <div className="project-copy">
              <small>PROJECT {p.n} · FEATURED WORK</small>

              <h3>{p.title}</h3>

              <h4>{p.sub}</h4>

              <p>{p.desc}</p>

              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <div className="tags">
                {p.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> GitHub ↗
                </a>

                {p.extra && (
                  <a
                    href={p.extra}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Agensi Skill ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="note">
        Project showcase panels are custom illustrative concepts, not
        screenshots of live applications.
      </p>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section wrap">
      <Heading
        eyebrow="WHERE I'VE WORKED"
        title="Experience"
        desc="My professional experience and practical development journey."
      />

      <article className="experience">
        <small>INTERNSHIP · 6 MONTHS</small>

        <h3>Web Application Development Intern</h3>

        <h4>K Smart Tech Solutions</h4>

        <p className="meta">
          <CalendarDays /> December 2023 – May 2024
          <MapPin /> Nellore, Andhra Pradesh
        </p>

        <ul>
          <li>
            Worked on developing and updating responsive web application
            interfaces.
          </li>

          <li>
            Used React, HTML, CSS and JavaScript to build reusable UI
            components.
          </li>

          <li>
            Worked with Context API for application state management.
          </li>

          <li>
            Contributed to testing, debugging and resolving website issues.
          </li>
        </ul>

        <div className="tags">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Context API', 'Git'].map(
            (x) => (
              <span key={x}>{x}</span>
            )
          )}
        </div>
      </article>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section wrap">
      <Heading
        eyebrow="ACADEMIC BACKGROUND"
        title="My Education"
        desc="My academic journey and educational qualifications."
      />

      <div className="edu-grid">
        {education.map((e) => {
          const degree = e.degree.toLowerCase();

          const studyPeriod = degree.includes('mca')
            ? '2024–2026'
            : degree.includes('b.sc')
              ? '2021–2024'
              : degree.includes('intermediate')
                ? '2018–2020'
                : degree.includes('ssc')
                  ? '2017–2018'
                  : e.year;

          const isIntermediate = degree.includes('intermediate');
          const isSSC = degree.includes('ssc');

          const scoreLabel = isSSC ? 'GPA' : 'AGGREGATE CGPA';

          const scoreValue =
            isIntermediate || isSSC
              ? `${e.score} / 10`
              : e.score;

          return (
            <article className="edu" key={e.degree}>
              <div>
                <GraduationCap />
                <small>{studyPeriod}</small>
              </div>

              <h3>{e.degree}</h3>

              <h4>{e.school}</h4>

              <p>{e.place}</p>

              <strong>
                {scoreLabel}
                <b>{scoreValue}</b>
              </strong>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Certifications() {
  const certificateItems = [
    {
      title: 'Python Programming',
      issuer: 'GeeksforGeeks',
      image: '/certificates/python-certificate.png'
    },
    {
      title: 'JavaScript (ES6+)',
      issuer: 'GeeksforGeeks',
      image: '/certificates/javascript-certificate.png'
    },
    {
      title: 'React JS',
      issuer: 'GeeksforGeeks',
      image: '/certificates/react-certificate.png'
    }
  ];

  return (
    <section id="certifications" className="section wrap">
      <Heading
        eyebrow="ACHIEVEMENTS"
        title="My Certifications"
        desc="Courses and certifications reflecting my continued learning."
      />

      <div className="cert-grid">
        {certificateItems.map((cert) => (
          <article className="cert" key={cert.title}>
            <a
              href={cert.image}
              target="_blank"
              rel="noreferrer"
              title={`View ${cert.title}`}
              style={{
                display: 'block',
                textDecoration: 'none',
                color: 'inherit'
              }}
            >
              <img
                src={cert.image}
                alt={`${cert.title} - ${cert.issuer}`}
                style={{
                  width: '100%',
                  display: 'block',
                  borderRadius: '12px',
                  cursor: 'pointer'
                }}
              />

              <div>
                <b>{cert.title}</b>
                <small>Issued by {cert.issuer}</small>
                <small>Original Certificate · Click to view</small>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    [
      'Email',
      'sksharooq61@gmail.com',
      'mailto:sksharooq61@gmail.com'
    ],
    [
      'GitHub',
      'github.com/sharooq599',
      'https://github.com/sharooq599'
    ],
    [
      'LinkedIn',
      'shaik-sharooq-ali',
      'https://www.linkedin.com/in/shaik-sharooq-ali/'
    ],
    [
      'LeetCode',
      'Sharooq-ali_13',
      'https://leetcode.com/u/Sharooq-ali_13/'
    ]
  ];

  return (
    <section id="contact" className="section wrap contact">
      <Heading
        eyebrow="GET IN TOUCH"
        title="Let's Connect"
        desc="Open to opportunities, collaborations and connecting with professionals. Feel free to reach out."
      />

      <div className="contact-grid">
        {items.map(([a, b, c], i) => (
          <a
            href={c}
            key={a}
            target={c.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
          >
            <span>{['✉', '⌘', 'in', '〈〉'][i]}</span>

            <div>
              <small>{a}</small>
              <b>{b}</b>
            </div>

            <ArrowUpRight />
          </a>
        ))}
      </div>

      <p className="location">
        <MapPin /> Hyderabad, Telangana, India
      </p>

      <footer>
        © {new Date().getFullYear()} Shaik Sharooq Ali. All rights reserved.
        <span>Designed & built with React and Three.js.</span>
      </footer>
    </section>
  );
}

function ScrollEffects() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 650);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <button className={`back-to-top ${showTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" tabIndex={showTop ? 0 : -1}>
        <ArrowUp size={17} />
      </button>
    </>
  );
}

export default function App() {
  return (
    <>
      <Scene />
      <ScrollEffects />
      <Nav />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
