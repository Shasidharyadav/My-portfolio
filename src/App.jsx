import { useState } from 'react';
import { links, experience, skills } from './profile';
import homeImage from './media/hisaab-home.webp';
import reviewImage from './media/hisaab-review.webp';
import receiptImage from './media/hisaab-receipt.webp';
import surplusImage from './media/surplus-dashboard.webp';

const hisaab = 'https://github.com/Shasidharyadav/Hisaab';
const netweaver = 'https://github.com/Shasidharyadav/netweaver-sre';
const surplus = 'https://github.com/Shasidharyadav/SurplusServe';

function Header() {
  return (
    <header className="site-header wrap">
      <a href="#top" className="signature" aria-label="Shasidhar Rodda, home">shasi<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
      </nav>
      <a href="#contact" className="header-contact">Get in touch <span aria-hidden="true" className="out-arrow"></span></a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-eyebrow"><span>Software Development Engineer</span><span>Bengaluru, India</span></div>
      <h1 id="hero-title">Shasidhar <em>Rodda<span>.</span></em></h1>
      <div className="hero-bottom">
        <div className="current-role"><span className="role-dot" aria-hidden="true" /><span>Currently at <strong>Meesho</strong><br /><span className="role-team">AI Services · SDE I</span></span></div>
        <p>I build backend systems, conversational AI and products people can actually use. I like working across the stack, from designing an API to shipping the experience around it.</p>
        <div className="hero-links"><a className="button dark" href="#projects">Explore projects <span aria-hidden="true">↓</span></a><a className="underlink" href={links.github}>GitHub <span aria-hidden="true" className="out-arrow"></span></a></div>
      </div>
    </section>
  );
}

function HisaabProject() {
  const views = [
    { id: 'review', label: 'Review sale', src: reviewImage, alt: 'Hisaab prototype sale review with example payment split and confirmation controls' },
    { id: 'receipt', label: 'Receipt', src: receiptImage, alt: 'Hisaab prototype receipt after confirming the example sale' },
  ];
  const [active, setActive] = useState('review');
  const selected = views.find(v => v.id === active);
  return (
    <article className="feature-project" aria-labelledby="hisaab-title">
      <div className="feature-copy">
        <div className="project-meta">Build with Gemini · Team project</div>
        <h3 id="hisaab-title">Hisaab<span>.</span></h3>
        <p className="project-lead">Bookkeeping at the speed of a conversation.</p>
        <p>A voice-first system for kirana merchants. A spoken or typed sale becomes an itemised draft that can be checked and confirmed before the stock and credit ledger change.</p>
        <div className="project-tech">Gemini Live · ADK · FastAPI · Firestore</div>
        <a href={hisaab} className="underlink">View repository <span aria-hidden="true" className="out-arrow"></span></a>
        <details className="case-details">
          <summary>Engineering case study <span aria-hidden="true" className="expand-icon">+</span></summary>
          <div className="detail-body">
            <h4>The challenge</h4>
            <p>Natural language is flexible; financial writes are not. One sale needs a consistent ledger, inventory balance and customer credit record.</p>
            <h4>The approach</h4>
            <p>Voice and typed requests share scoped business functions. The model resolves intent and selects tools; application logic validates the draft, and a separate confirmation endpoint records the transaction.</p>
            <h4>The trade-off</h4>
            <p>Explicit approval adds a step, but prevents an ambiguous request from silently changing money or stock. Deterministic shortcuts handle common read-only reports without a model call.</p>
            <a className="underlink" href={hisaab + '/blob/main/docs/V3_ARCHITECTURE.md'}>Architecture notes <span aria-hidden="true" className="out-arrow"></span></a>
          </div>
        </details>
      </div>
      <div className="feature-media">
        <div className="feature-media-label"><span>Prototype walkthrough</span><span>Demo data</span></div>
        <div className="device-stage">
          <div className="device home-device"><img src={homeImage} alt="Hisaab prototype home screen with voice assistant, stock and credit overview" width="416" height="900" /></div>
          <div className="device detail-device"><img src={selected.src} alt={selected.alt} width="416" height={active === 'review' ? '597' : '727'} /></div>
        </div>
        <div className="media-controls">
          {views.map(v=><button key={v.id} aria-pressed={v.id===active} className={v.id===active?'selected':''} onClick={()=>setActive(v.id)} type="button">{v.label}</button>)}
        </div>
      </div>
    </article>
  );
}

function NetweaverProject() {
  return (
    <article className="secondary-project" aria-labelledby="net-title">
      <div className="project-art net-art">
        <div className="net-head"><span>SIMULATED INCIDENT ENVIRONMENT</span><span className="net-light" aria-hidden="true" /></div>
        <div className="net-stats"><div><strong>100</strong><span>Simulated nodes</span></div><div><strong>22</strong><span>Fault scenarios</span></div></div>
        <div className="reward-chart">
          <h4>Average episode reward</h4>
          <div className="chart-row"><span>Baseline</span><div className="chart-track"><div className="chart-bar baseline" style={{width:'54%'}} /></div><strong>0.540</strong></div>
          <div className="chart-row"><span>Heuristic</span><div className="chart-track"><div className="chart-bar trained" style={{width:'98.9%'}} /></div><strong>0.989</strong></div>
          <p>Repository-reported simulated evaluation · 30 episodes per evaluation</p>
        </div>
      </div>
      <div className="secondary-copy">
        <p className="project-meta">Infrastructure simulation · OpenEnv</p>
        <h3 id="net-title">NetWeaver SRE</h3>
        <p>A reinforcement-learning environment for incident diagnosis and remediation in a simulated GPU cluster. Typed actions, randomized failures and a deterministic grader let policies be evaluated against repeatable scenarios.</p>
        <div className="project-tech">Python · OpenEnv · Docker</div>
        <a className="underlink" href={netweaver}>View repository &amp; evidence <span aria-hidden="true" className="out-arrow"></span></a>
        <details className="case-details">
          <summary>Engineering case study <span className="expand-icon" aria-hidden="true">+</span></summary>
          <div className="detail-body"><h4>Why build an environment?</h4><p>Incident response needs feedback after each action, not just a correct textual answer. The environment simulates structured telemetry, target selection and remediation in a bounded episode.</p><h4>How it works</h4><p>A randomized fault reset and ordered remediation tasks test diagnosis and recovery. Composable rubrics score diagnosis, resolution and safe practice.</p><h4>Evidence boundary</h4><p>The public README reports a heuristic-policy evaluation in simulation. It is not a production-cluster benchmark or evidence of a trained LLM.</p></div>
        </details>
      </div>
    </article>
  );
}

function SurplusProject() {
  return (
    <article className="secondary-project" aria-labelledby="surplus-title">
      <div className="project-art surplus-art">
        <div className="browser-frame"><div className="browser-bar"><i></i><i></i><i></i><span>SurplusServe · project screenshot</span></div><img src={surplusImage} alt="SurplusServe public repository screenshot showing the available food items dashboard" width="1300" height="619" loading="lazy" /></div>
      </div>
      <div className="secondary-copy">
        <p className="project-meta">Full-stack · Hackathon</p>
        <h3 id="surplus-title">SurplusServe</h3>
        <p>A food redistribution platform linking donors to recipients, with searchable listings, role-based flows and notifications.</p>
        <div className="project-tech">React · Node.js · Express · MongoDB</div>
        <a className="underlink" href={surplus}>View repository <span aria-hidden="true" className="out-arrow"></span></a>
        <details className="case-details">
          <summary>Engineering case study <span className="expand-icon" aria-hidden="true">+</span></summary>
          <div className="detail-body"><h4>The challenge</h4><p>Helping recipients discover food donations while enabling donors to publish and manage available items.</p><h4>The approach</h4><p>A React interface consumes Node and Express routes with MongoDB persistence, authentication and notification workflows.</p></div>
        </details>
      </div>
    </article>
  );
}
function Projects() {
  return (
    <section className="wrap section" id="projects" aria-labelledby="projects-title">
      <div className="section-intro"><h2 id="projects-title">Selected work<span>.</span></h2><p>Products, experiments and the engineering decisions behind them.</p></div>
      <HisaabProject />
      <div className="project-pair"><NetweaverProject /><SurplusProject /></div>
      <div className="additional-work">
        <h3>Other projects</h3>
        <a href="https://github.com/Shasidharyadav/Mediapipe-pose-estimation"><div><strong>Pose Estimation</strong><small>Browser-based computer vision · React, MediaPipe</small></div><span aria-hidden="true" className="out-arrow"></span></a>
        <a href="https://github.com/Shasidharyadav/Mental-Health"><div><strong>Chitti</strong><small>Conversational NLP prototype · Python, Flask</small></div><span aria-hidden="true" className="out-arrow"></span></a>
        <a href={links.github}><div><strong>All repositories</strong><small>Explore more experiments on GitHub</small></div><span aria-hidden="true" className="out-arrow"></span></a>
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section className="work-section" id="work"><div className="wrap work-inner">
      <div className="section-intro"><h2>My experience<span>.</span></h2><p>From working prototypes to software used in production.</p></div>
      <div className="work-feature">
        <div className="company-heading"><h3>Meesho</h3><p>AI Services · Bengaluru</p><div className="team-time">May 2025 — present</div></div>
        <div className="company-body">
          <h4>Software Development Engineer I</h4><p className="date">Nov 2025 — present</p>
          <p>I work on the systems that let teams configure, test and integrate production voice agents. My scope spans backend services, integrations, agent tooling and rollout support.</p>
          <ul className="work-list"><li><strong>Platform configuration</strong><span>Led rollout of a shared catalogue for model, voice and provider configurations across services.</span></li><li><strong>Product engineering</strong><span>Built onboarding workflows and a chat testing experience for conversational agents.</span></li><li><strong>Backend services</strong><span>Own CRM integrations and support API reliability, production operations and releases.</span></li></ul>
          <div className="trainee"><h4>Software Development Engineer Trainee</h4><p className="date">May 2025 — Nov 2025</p><p>Built CRM integration services for enterprise voice agents, taking integrations from requirements through rollout.</p></div>
        </div>
      </div>
      <div className="earlier-work">{experience.slice(1).map(job=><article key={job.company}><h3>{job.company}</h3><p>{job.roles[0].title}</p><p className="date">{job.roles[0].dates}</p><p>{job.roles[0].highlights[0]}</p></article>)}</div>
    </div></section>
  );
}
function About() {
  return (
    <section className="wrap section about" id="about"><div className="about-intro"><h2>A bit about me<span>.</span></h2><p>I studied Computer Science at GITAM University, graduating in 2025. I enjoy hackathons and building projects that make difficult technical ideas useful.</p><p>In college I led technical and marketing initiatives with the Entrepreneurship Club and participated in the Pravaah AI Hackathon and Amazon ML Challenge.</p></div><div className="skills-list"><h3>Working toolkit</h3>{skills.map(group=><div key={group.group}><h4>{group.group}</h4><p>{group.items.join(' · ')}</p></div>)}</div></section>
  );
}
function Contact() {
  return (
    <footer className="footer" id="contact"><div className="wrap"><div className="footer-main"><div><p>Have a project or engineering opportunity in mind?</p><h2>Let’s talk<span>.</span></h2></div><div className="footer-links"><a href={links.linkedin}>LinkedIn <span aria-hidden="true" className="out-arrow"></span></a><a href={links.github}>GitHub <span aria-hidden="true" className="out-arrow"></span></a><button type="button" onClick={()=>window.print()}>Print profile <span aria-hidden="true" className="out-arrow"></span></button></div></div><div className="footer-bottom"><span>Shasidhar Rodda · Built with React</span><a href="#top">Back to top ↑</a></div></div></footer>
  );
}
export default function App(){
  return <><a href="#main" className="skip-link">Skip to content</a><Header /><main id="main"><Hero /><Projects /><Experience /><About /></main><Contact /></>;
}
