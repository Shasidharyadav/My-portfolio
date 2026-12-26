import { experience, links, projects, skills } from './profile';

const navigation = [
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label="Shasidhar Rodda, home">
          <span className="monogram" aria-hidden="true">SR</span>
          <span>shasidhar<span className="wordmark-accent">.</span></span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-link" href={links.linkedin}>LinkedIn <Arrow /></a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-label"><span className="status-dot" aria-hidden="true" /> Software Development Engineer · Meesho</p>
        <h1 id="hero-title">Hi, I’m <span className="name">Shasidhar Rodda.</span><br />
          <span className="hero-muted">I build AI systems for real-world products.</span>
        </h1>
        <p className="intro">I work across conversational AI, backend services and product interfaces at Meesho AI Services, taking features from design and integration through testing and production support.</p>
        <div className="hero-actions">
          <a className="button primary" href="#experience">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href={links.github}>GitHub <Arrow /></a>
        </div>
        <p className="location"><span aria-hidden="true">◉</span> Bengaluru, India</p>
      </div>
      <aside className="focus-panel" aria-label="Engineering focus">
        <div className="panel-head"><span>Engineering focus</span><span className="panel-dot" aria-hidden="true" /></div>
        <div className="focus-flow">
          <div className="focus-node">
            <span className="node-icon" aria-hidden="true">≋</span>
            <div><strong>Conversational AI</strong><small>Voice, chat & agent configuration</small></div>
          </div>
          <div className="flow-line" aria-hidden="true" />
          <div className="focus-node">
            <span className="node-icon" aria-hidden="true">{'{ }'}</span>
            <div><strong>Backend services</strong><small>APIs, CRM & integrations</small></div>
          </div>
          <div className="flow-line" aria-hidden="true" />
          <div className="focus-node">
            <span className="node-icon" aria-hidden="true">✓</span>
            <div><strong>Production reliability</strong><small>Evaluation, testing & rollout</small></div>
          </div>
        </div>
        <div className="panel-footer">End-to-end engineering · AI & software</div>
      </aside>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-title">
      <div className="section-heading-row">
        <div className="section-title">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">From prototype to production.</h2>
        </div>
        <p className="section-description">Building software with an emphasis on ownership, reliable integrations and useful product experiences.</p>
      </div>
      <div className="experience-list">
        {experience.map((job, index) => (
          <article className={'job' + (index === 0 ? ' current-job' : '')} key={job.company}>
            <div className="company-column">
              <div className="company-mark" aria-hidden="true">{job.company[0]}</div>
              <div><h3>{job.company}</h3><p>{job.team}</p></div>
            </div>
            <div className="roles">
              {job.roles.map(role => (
                <div className="role" key={role.title}>
                  <div className="role-title"><h4>{role.title}</h4><span className="date">{role.dates}</span></div>
                  <ul>{role.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section project-section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading-row">
          <div className="section-title">
            <p className="eyebrow">Selected projects</p>
            <h2 id="projects-title">Things I’ve built.</h2>
          </div>
          <a className="text-link" href={links.github}>More on GitHub <Arrow /></a>
        </div>
        <div className="project-grid">
          {projects.map(project => (
            <article className={'project-card' + (project.feature ? ' featured' : '')} key={project.name}>
              <div className="project-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.detail && <p className="project-detail">{project.detail}</p>}
                <ul className="tags" aria-label="Technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
                <a className="text-link project-link" href={project.link} aria-label={'View ' + project.name + ' source on GitHub'}>View source <Arrow /></a>
              </div>
              {project.feature && (
                <div className="project-flow" aria-label="Hisaab workflow: speak or type, interpret request, review and confirm, record operation">
                  <div className="diagram-label">Hisaab workflow</div>
                  {['Speak or type', 'Interpret request', 'Review & confirm', 'Record operation'].map((step, i) => (
                    <div className="diagram-step" key={step}>
                      <span className="step-index">{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong>
                    </div>
                  ))}
                  <div className="diagram-caption">Financial writes require confirmation.</div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <div className="section-title">
        <p className="eyebrow">Technical toolkit</p>
        <h2 id="skills-title">Tools I work with.</h2>
      </div>
      <div className="skills-grid">
        {skills.map(group => (
          <article className="skill-group" key={group.group}>
            <h3>{group.group}</h3>
            <ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="background-grid">
        <article>
          <p className="eyebrow">Education</p>
          <h3>B.Tech, Computer Science</h3>
          <p>GITAM University, Hyderabad</p>
          <p className="date">2021 – 2025</p>
        </article>
        <article>
          <p className="eyebrow">Community & leadership</p>
          <h3>Hackathons & student initiatives</h3>
          <p>Pravaah AI Hackathon and Amazon ML Challenge finalist. Previously served as Technical Lead and Marketing Lead at GITAM’s Entrepreneurship Club.</p>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title">Let’s talk engineering.</h2>
          <p>Interested in applied AI, backend systems or building great software? Connect with me on LinkedIn or explore my work on GitHub.</p>
        </div>
        <div className="contact-actions">
          <a className="button light-button" href={links.linkedin}>Connect on LinkedIn <Arrow /></a>
          <a className="button outline-button" href={links.github}>Explore GitHub <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="container footer">
        <span>© {new Date().getFullYear()} Shasidhar Rodda</span>
        <div className="footer-actions">
          <button className="print-button" type="button" onClick={() => window.print()}>Print profile</button>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
