import { useEffect } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { experience, projects } from "./content";
import type { Project } from "./content";
import "./App.css";

const email = "iyanu752@gmail.com";
const myproof = projects[0];

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" to="/" aria-label="Iyanu Ahmed, home">IA<span className="wordmark-dot">.</span></Link>
        <nav aria-label="Primary navigation" className="main-nav">
          <a href="/#work">Work</a>
          <a href="/#experience">Experience</a>
          <a href="/#about">About</a>
        </nav>
        <a className="header-contact" href={`mailto:${email}`}>Get in touch</a>
      </div>
    </header>
  );
}

function SectionHeading({ index, label, title, note, id }: { index: string; label: string; title: string; note: string; id: string }) {
  return <div className="section-heading"><div className="section-index"><span>{index}</span><span>{label}</span></div><h2 id={id}>{title}</h2><p>{note}</p></div>;
}

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="project-visual project-visual--myproof-africa">
      <div className="project-type-art" aria-hidden="true"><span>MY</span><span>PROOF<span className="type-period">.</span></span></div>
      <span className="visual-caption">{project.number} / {project.category}</span>
    </div>
  );
}

function Home() {
  return <><main>
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-meta"><span>Portfolio / {new Date().getFullYear()}</span><span>Software engineer / Lagos, Nigeria</span></div>
      <div className="hero-main">
        <div className="hero-title-wrap"><p className="eyebrow"><span className="red-square" /> Full stack software engineer</p><h1 id="hero-title">Iyanu<br />Ahmed<span className="hero-period">.</span></h1></div>
        <div className="hero-aside"><p>I build reliable systems and clear interfaces for complex products.</p><span className="hero-subline">CRM / HR & payroll / backend systems</span></div>
      </div>
      <div className="hero-bottom"><p>Currently building workforce and payroll tools at SNARP. Previously shipped enterprise CRM systems at ATB Technologies.</p><a className="text-link" href="#work">Explore work</a></div>
    </section>

    <section className="work-section" id="work" aria-labelledby="work-title"><div className="container">
      <SectionHeading index="01" label="Featured project" title="Built for use." note="A digital receipt and transaction verification product for African businesses." id="work-title" />
      <Link className="project-card featured-project" to="/work/myproof-africa">
        <ProjectVisual project={myproof} />
        <div className="project-card-content"><div className="project-card-top"><span>{myproof.category}</span><span>01 / 01</span></div><div className="project-card-bottom"><div><h3>{myproof.title}</h3><p>{myproof.summary}</p></div><span className="project-arrow">View case study</span></div></div>
      </Link>
    </div></section>

    <section className="experience-section container" id="experience" aria-labelledby="experience-title">
      <SectionHeading index="02" label="Experience" title="In practice." note="Work experience from my CV." id="experience-title" />
      <div className="experience-list">{experience.map((job, index) => <article className="experience-item" key={job.company}><span className="experience-number">0{index + 1}</span><div><h3>{job.company}</h3><p className="experience-role">{job.role}</p><p className="experience-summary">{job.summary}</p><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div><span className="experience-period">{job.period}</span></article>)}</div>
    </section>

    <section className="about-section" id="about" aria-labelledby="about-title"><div className="container about-grid"><div><span className="section-kicker">03 / About</span><h2 id="about-title">Curious by<br />design<span>.</span></h2></div><div className="about-copy"><p className="about-lead">I work where product needs meet engineering constraints: from customer-facing React and Angular interfaces to APIs, data flows, and operational tooling.</p><p>My recent work spans financial services CRM, workforce management, payroll, and digital receipts. I care about systems that stay useful after launch: clear workflows, resilient services, and maintainable code.</p><div className="about-facts"><div><span>Education</span><strong>B.Sc. Computer Science<br />Joseph Ayo Babalola University</strong></div><div><span>Based in</span><strong>Lagos, Nigeria<br />GMT +1</strong></div></div><a className="text-link" href="/Iyanu_Ahmed_CV.pdf" target="_blank" rel="noopener noreferrer">Download resume</a></div></div></section>

    <section className="contact-section container" id="contact" aria-labelledby="contact-title"><div className="contact-top"><span>04 / Contact</span><span>Open to conversations about engineering roles and products</span></div><h2 id="contact-title">Let's build<br /><em>something useful.</em></h2><a className="contact-email" href={`mailto:${email}`}>{email}</a></section>
  </main><Footer /></>;
}

function ProjectPage() {
  const project = myproof;
  return <><main className="case-study container">
    <a className="back-link" href="/#work">Back to work</a>
    <div className="case-heading"><div className="case-kicker"><span>01 / 01</span><span>{project.category}</span></div><h1>{project.title}<span>.</span></h1><p>{project.summary}</p></div>
    <ProjectVisual project={project} />
    <div className="case-body"><aside><span>Project overview</span><div>{project.stack.map(item => <span key={item}>{item}</span>)}</div></aside><div className="case-prose"><h2>My contribution</h2><p>{project.contribution}</p><h2>What was delivered</h2>{project.details.map(detail => <p key={detail}>{detail}</p>)}<div className="case-links">{project.links.map(link => <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div></div></div>
  </main><Footer /></>;
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><Link className="footer-wordmark" to="/">Iyanu Ahmed<span>.</span></Link><div><span>Elsewhere</span><a href="https://github.com/iyanu752" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/ahmed-iyanuoluwa-b4111a26a" target="_blank" rel="noopener noreferrer">LinkedIn</a></div><div><span>Details</span><a href="/Iyanu_Ahmed_CV.pdf" target="_blank" rel="noopener noreferrer">Resume</a><a href={`mailto:${email}`}>Email</a></div></div><div className="container footer-bottom"><span>(c) {new Date().getFullYear()} Iyanu Ahmed</span><span>Designed with clarity. Built with care.</span><a href="#top">Back to top</a></div></footer>;
}

function App() {
  return <BrowserRouter><ScrollReset /><div id="top"><Header /><Routes><Route path="/" element={<Home />} /><Route path="/work/myproof-africa" element={<ProjectPage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></div></BrowserRouter>;
}

export default App;
