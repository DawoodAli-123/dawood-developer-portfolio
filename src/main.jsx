import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
  Database,
  Cloud,
  Layers3,
  Terminal,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';
import './styles.css';

const skills = [
  {
    title: 'Backend engineering',
    icon: Code2,
    items: ['Python 3', 'FastAPI', 'Flask', 'Flask-RESTX', 'REST APIs', 'Microservices', 'Async I/O'],
  },
  {
    title: 'Data & persistence',
    icon: Database,
    items: ['PostgreSQL', 'Oracle SQL', 'SQLAlchemy', 'Pydantic', 'Query optimization'],
  },
  {
    title: 'Cloud & delivery',
    icon: Cloud,
    items: ['Docker', 'Podman', 'Kubernetes', 'Docker Compose', 'GitLab CI/CD', 'AWS', 'Microsoft Azure'],
  },
  {
    title: 'AI & engineering practices',
    icon: Layers3,
    items: ['LLMs & AI Agents', 'JWT & RBAC', 'OpenAPI / Swagger', 'Structured logging', 'Multithreading', 'Agile delivery'],
  },
];

const projects = [
  {
    n: '01',
    type: 'ENTERPRISE PLATFORM',
    title: 'Lumos',
    subtitle: 'Enterprise Automation Testing Platform',
    desc: 'A Flask-based platform for orchestrating automated test executions. Implemented a multithreaded dispatcher and execution orchestration, resolving test packs at runtime and isolating executions in Docker containers.',
    stack: ['Python', 'Flask', 'Flask-RESTX', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
    points: [
      '20 concurrent execution threads',
      'Container-isolated test runs',
      'Layered routes → services → repository architecture',
      'Structured execution reports and API documentation',
    ],
  },
  {
    n: '02',
    type: 'PERSONAL PROJECT · MICROSERVICES',
    title: 'Secure Task Management',
    subtitle: 'FastAPI Microservices System',
    desc: 'A secure backend system designed around independently structured services, with token-based authentication, role-based access control and validated API boundaries.',
    stack: ['FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'Docker Compose'],
    points: [
      'JWT authentication and RBAC',
      'Async endpoints, pagination and filtering',
      'Reported API latency improvement: 280 ms → 160 ms',
      'Strict validation reduced invalid-request errors by 60%',
    ],
  },
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'Tata Consultancy Services (TCS)',
    period: 'Oct 2022 – Present',
    location: 'Chennai, India',
    desc: 'Worked on backend development for enterprise platforms, progressing from support-oriented responsibilities into Python development and authentication-focused platform engineering.',
    bullets: [
      'Developed and enhanced backend APIs using Python and Flask-based services.',
      'Contributed to Lumos enterprise automation platform and execution orchestration.',
      'Worked with PostgreSQL, Docker, API documentation and CI/CD workflows.',
      'Collaborated with cross-functional teams in an Agile delivery environment.',
    ],
  },
];

const certs = [
  {
    title: 'AWS Certified Cloud Practitioner',
    url: 'https://www.credly.com/badges/931df745-6069-452e-b093-ad21227142bc',
  },
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    url: 'https://learn.microsoft.com/en-us/users/dawoodalishaik-6889/credentials/f3d2698dfe1ee88d?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    title: 'Databricks Certified Data Engineer Associate',
    url: 'https://credentials.databricks.com/c534274a-eac0-454b-a496-3e940e3f076d#acc.lL2iXM4B',
  },
  {
    title: 'Claude Certified Developer – Foundations',
    url: 'https://www.credly.com/badges/f8f493b4-390f-42be-a85e-c6db0b8717bf',
  },
  {
    title: 'Claude Code 101',
    url: 'https://verify.skilljar.com/c/y2fjsiqad4ao',
  },
  {
    title: 'ServiceNow Certified System Administrator',
    url: 'https://YOUR-SERVICENOW-URL',
  },
];

function App() {
  const [open, setOpen] = React.useState(false);
  const nav = [
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Experience', 'experience'],
    ['Projects', 'projects'],
    ['Certifications', 'certifications'],
    ['Contact', 'contact'],
  ];

  return (
    <>
      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">D.</span>
          <span>
            DAWOOD ALI SHAIK<span className="brand-muted"> / ENGINEER</span>
          </span>
        </a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, id]) => (
            <a key={id} onClick={() => setOpen(false)} href={'#' + id}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> PYTHON BACKEND &amp; GENAI ENGINEER
            </div>
            <h1>
              Building the<br />
              <em>systems</em> behind<br />
              great products<span className="accent">.</span>
            </h1>
            <p className="hero-lead">
              I’m <strong>Dawood Ali Shaik</strong>, a Python Backend Engineer focused on reliable APIs, scalable
              microservices, cloud-native delivery, and practical AI-assisted engineering.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="btn secondary" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={14} /> Chennai, India
              </span>
              <span>
                <Code2 size={14} /> Python · FastAPI · Flask
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-top">
                <span />
                <span />
                <span />
                <label>backend.py</label>
              </div>
              <div className="code-body">
                <div>
                  <i>01</i>
                  <b className="purple">class</b> <b className="cyan">BackendEngineer</b>:
                </div>
                <div>
                  <i>02</i> <b className="purple">def</b> <b className="yellow">build</b>(self):
                </div>
                <div>
                  <i>03</i>  stack = [
                </div>
                <div>
                  <i>04</i>   <span className="green">"Python"</span>,
                </div>
                <div>
                  <i>05</i>   <span className="green">"FastAPI"</span>,
                </div>
                <div>
                  <i>06</i>   <span className="green">"Microservices"</span>
                </div>
                <div>
                  <i>07</i>  ]
                </div>
                <div>
                  <i>08</i>  <b className="purple">return</b> <span className="cyan">reliable_systems</span>
                </div>
                <div className="cursor-line">
                  <i>09</i>  <span className="cursor">▋</span>
                </div>
              </div>
              <div className="window-foot">
                <span>
                  <span className="status-dot" /> SYSTEMS READY
                </span>
                <span>UTF-8 · PYTHON</span>
              </div>
            </div>
            <div className="float-chip chip-top">
              <Code2 size={15} /> API DESIGN
            </div>
            <div className="float-chip chip-bottom">
              <Layers3 size={15} /> MICROSERVICES
            </div>
            <div className="hero-index">01 — PROFILE</div>
          </div>
        </section>

        <section className="ticker">
          <div>
            PYTHON <b>✳</b> FASTAPI <b>✳</b> FLASK <b>✳</b> MICROSERVICES <b>✳</b> POSTGRESQL <b>✳</b> DOCKER <b>✳</b> KUBERNETES <b>✳</b> CLOUD <b>✳</b> GENAI <b>✳</b> PYTHON <b>✳</b> FASTAPI <b>✳</b>
          </div>
        </section>

        <section className="section wrap" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <div>
              <h2>
                Backend thinking.<br />
                <em>Product impact.</em>
              </h2>
              <div className="profile-frame">
                <img src="/dawood-profile.jpg" alt="Dawood Ali Shaik" />
              </div>
            </div>
            <div>
              <p className="large-copy">
                I build backend services that are dependable, maintainable and ready for real-world workloads.
              </p>
              <p className="body-copy">
                With 4+ years of software engineering experience, I’ve worked across Python backend development,
                enterprise automation platforms and API-driven systems. I enjoy turning complex requirements into clean
                service boundaries, efficient data access and observable applications.
              </p>
              <p className="body-copy">
                My approach combines strong fundamentals with practical delivery: thoughtful API design, validation,
                performance tuning, containerization, and continuous learning in Generative AI and LLM workflows.
              </p>
              <div className="stats">
                <div>
                  <strong>4+</strong>
                  <span>Years in software</span>
                </div>
                <div>
                  <strong>20</strong>
                  <span>Concurrent threads</span>
                </div>
                <div>
                  <strong>43%</strong>
                  <span>Reported latency reduction</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="wrap">
            <div className="section-kicker">02 / TOOLKIT</div>
            <div className="section-heading">
              <h2>
                Tools of the <em>trade.</em>
              </h2>
              <p>A practical stack for designing, building and shipping backend systems.</p>
            </div>
            <div className="skill-grid">
              {skills.map(({ title, icon: Icon, items }, i) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-top">
                    <span>0{i + 1}</span>
                    <Icon size={21} />
                  </div>
                  <h3>{title}</h3>
                  <div className="tag-list">
                    {items.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="experience">
          <div className="section-kicker">03 / EXPERIENCE</div>
          <div className="section-heading">
            <h2>
              Where I’ve <em>worked.</em>
            </h2>
            <p>Growing through hands-on engineering and enterprise delivery.</p>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <article className="experience-card" key={e.company}>
                <div className="timeline-mark" />
                <div className="experience-head">
                  <div>
                    <h3>{e.role}</h3>
                    <h4>{e.company}</h4>
                  </div>
                  <div className="period">
                    {e.period}
                    <span>{e.location}</span>
                  </div>
                </div>
                <p>{e.desc}</p>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={15} />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section project-section" id="projects">
          <div className="wrap">
            <div className="section-kicker">04 / SELECTED WORK</div>
            <div className="section-heading">
              <h2>
                Built to <em>work.</em>
              </h2>
              <p>A closer look at backend systems and engineering challenges.</p>
            </div>
            <div className="project-list">
              {projects.map((p) => (
                <article className="project-card" key={p.n}>
                  <div className="project-number">{p.n}</div>
                  <div className="project-content">
                    <div className="project-type">{p.type}</div>
                    <h3>{p.title}</h3>
                    <h4>{p.subtitle}</h4>
                    <p>{p.desc}</p>
                    <div className="tag-list">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <ul className="project-points">
                      {p.points.map((x) => (
                        <li key={x}>
                          <span>↗</span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-art">
                    <div className="art-grid" />
                    <div className="art-icon">{p.n === '01' ? <Terminal size={54} /> : <Layers3 size={54} />}</div>
                    <div className="art-label">{p.n === '01' ? 'EXECUTION ENGINE' : 'SECURE API SYSTEM'}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="certifications">
          <div className="section-kicker">05 / CONTINUOUS LEARNING</div>
          <div className="section-heading">
            <h2>
              Knowledge in <em>practice.</em>
            </h2>
            <p>Certifications and learning across cloud, data and AI-assisted development.</p>
          </div>
          <div className="cert-grid">
            {certs.map((c, i) => (
              <a
                className="cert"
                key={c.title}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${c.title} credential`}
              >
                <span>0{i + 1}</span>
                <p>{c.title}</p>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="wrap contact-inner">
            <div className="section-kicker">06 / CONTACT</div>
            <h2>
              Have a good problem<br />
              to <em>solve?</em>
            </h2>
            <p>
              Always happy to connect on backend engineering, cloud-native architectures, and practical GenAI projects.
            </p>
            <a className="btn primary" href="mailto:dawoodalishaik02@gmail.com">
              Start a conversation <ArrowUpRight size={17} />
            </a>
            <div className="contact-links">
              <a href="mailto:dawoodalishaik02@gmail.com">
                <Mail size={16} /> dawoodalishaik02@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/dawood-ali-shaik/" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn <ExternalLink size={13} />
              </a>
              <a href="https://github.com/DawoodAli-123" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">D.</span>
          <span>
            DAWOOD ALI SHAIK<span className="brand-muted"> / ENGINEER</span>
          </span>
        </a>
        <span>Designed &amp; built with purpose · © {new Date().getFullYear()} Dawood Ali Shaik</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
