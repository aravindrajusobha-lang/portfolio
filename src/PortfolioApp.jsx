import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Award, Check, ChevronDown, Code2, Download, ExternalLink, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolio as data } from './data/portfolio.js';

const slideIds = ['home', 'about', 'skills', 'projects', 'more-projects', 'education', 'certifications', 'contact'];
const slideNames = ['Home', 'About', 'Skills', 'Projects', 'More Projects', 'Education', 'Certifications', 'Contact'];
const ease = [0.22, 1, 0.36, 1];
const enter = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: .65, ease } } };

function SectionTitle({ eyebrow, title, accent, subtitle }) {
  return <motion.div className="section-title" variants={enter} initial="hidden" animate="visible"><p className="eyebrow"><span />{eyebrow}</p><h2>{title} <span className="gradient-text">{accent}</span></h2>{subtitle && <p className="section-subtitle">{subtitle}</p>}</motion.div>;
}

function AwardBadge() { return <a className="certified" href="#certifications" aria-label="Certified. View certifications" title="View certifications"><Check size={11} strokeWidth={3}/><span>Certified</span></a>; }

function CertificateCard({ certificate, index, onPreview }) {
  const [failed, setFailed] = useState(false);
  return <motion.article className="certificate-card glass" variants={enter} custom={index} transition={{ delay: index * .13 }} whileHover={{ y: -7 }}>
    <button className="certificate-preview" onClick={() => onPreview(certificate)} aria-label={`Preview ${certificate.title}`}>
      {!failed ? <img src={certificate.preview} width="842" height="595" alt={`${certificate.title} certificate issued by ${certificate.issuer}`} onError={() => setFailed(true)} /> : <span className="certificate-fallback"><Award size={42}/><small>Certificate preview</small></span>}
      <span className="preview-hint">Click to preview <ArrowUpRight size={15}/></span>
    </button>
    <div className="certificate-body"><span className="issuer-pill"><Award size={13}/>{certificate.issuer}</span><h3>{certificate.title}</h3>
      <div className="date-row"><span><small>Completed</small>{certificate.completed}</span><span><small>Issued</small>{certificate.issued}</span></div>
      <div className="tag-list">{certificate.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="certificate-actions"><a className="button button-primary" href={certificate.file} target="_blank" rel="noopener noreferrer">View certificate <ExternalLink size={15}/></a><a className="button button-quiet" href={data.verifyUrl} target="_blank" rel="noopener noreferrer">Verify <ArrowUpRight size={15}/></a></div>
    </div>
  </motion.article>;
}

function Lightbox({ certificate, close }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll('button:not([disabled]), a[href]');
        if (!nodes?.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = ''; previouslyFocused?.focus?.(); };
  }, [close]);
  return <motion.div className="lightbox-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) close(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.div className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={`${certificate.title} preview`} ref={dialogRef} initial={{ opacity: 0, scale: .96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .98 }}>
      <button ref={closeRef} className="lightbox-close icon-button" onClick={close} aria-label="Close certificate preview"><X/></button><div className="lightbox-image"><img src={certificate.preview} width="842" height="595" alt={`${certificate.title} certificate preview`} /></div><div className="lightbox-caption"><span>{certificate.issuer}</span><strong>{certificate.title}</strong><a href={certificate.file} target="_blank" rel="noopener noreferrer">Open PDF <ExternalLink size={14}/></a></div>
    </motion.div>
  </motion.div>;
}

export default function PortfolioApp() {
  const [active, setActive] = useState(Math.max(0, slideIds.indexOf(window.location.hash.slice(1))));
  const [certificate, setCertificate] = useState(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const touchStart = useRef(null);
  const go = useCallback(index => {
    const next = Math.max(0, Math.min(slideIds.length - 1, index));
    setActive(next);
    if (window.location.hash !== `#${slideIds[next]}`) window.history.pushState(null, '', `#${slideIds[next]}`);
  }, []);
  useEffect(() => {
    const hashChange = () => { const index = slideIds.indexOf(window.location.hash.slice(1)); if (index >= 0) setActive(index); };
    const keys = e => {
      if (certificate || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); go(active + 1); }
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(active - 1); }
      if (e.key === 'Home') { e.preventDefault(); go(0); }
      if (e.key === 'End') { e.preventDefault(); go(slideIds.length - 1); }
    };
    window.addEventListener('hashchange', hashChange); window.addEventListener('popstate', hashChange); window.addEventListener('keydown', keys);
    return () => { window.removeEventListener('hashchange', hashChange); window.removeEventListener('popstate', hashChange); window.removeEventListener('keydown', keys); };
  }, [active, certificate, go]);
  const down = e => { touchStart.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY }; };
  const up = e => { if (!touchStart.current) return; const dx = e.changedTouches[0].clientX - touchStart.current.x, dy = e.changedTouches[0].clientY - touchStart.current.y; if (Math.max(Math.abs(dx), Math.abs(dy)) > 65) go(active + (Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 1 : -1) : (dx < 0 ? 1 : -1))); touchStart.current = null; };
  return <div className="app-shell" onTouchStart={down} onTouchEnd={up}>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><a href="#home" className="brand" onClick={e => { e.preventDefault(); go(0); }}><span className="brand-mark">A</span><span>AR<span className="brand-dot">.</span></span></a><div className="topbar-current"><span className="live-dot"/>{slideNames[active]}</div><a className="topbar-cta" href={`mailto:${data.email}`}>Let’s talk <ArrowUpRight size={14}/></a></header>
    <aside className="pagination" aria-label="Slide navigation">{slideIds.map((id, i) => <button key={id} onClick={() => go(i)} className={`pagination-dot ${active === i ? 'active' : ''}`} aria-label={`Go to ${slideNames[i]} slide`} aria-current={active === i ? 'step' : undefined}><span>{slideNames[i]}</span></button>)}</aside>
    <main className="slides" aria-live="polite">
      <section className={`slide hero-slide ${active === 0 ? 'is-active' : ''}`} aria-hidden={active !== 0} inert={active !== 0}><div className="hero-copy"><motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={active === 0 ? { opacity: 1, y: 0 } : { opacity: 0 }} transition={{ delay: .1 }}><span/>PORTFOLIO · {data.location.toUpperCase()}</motion.p><motion.h1 initial={{ opacity: 0, y: 24 }} animate={active === 0 ? { opacity: 1, y: 0 } : { opacity: 0 }} transition={{ delay: .18, duration: .7, ease }}>Building digital<br/>experiences with<br/><em>curiosity.</em></motion.h1><motion.p className="hero-intro" initial={{ opacity: 0 }} animate={active === 0 ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: .36 }}>{data.name} <span className="muted-separator">/</span> <RoleTicker roles={data.roles}/></motion.p><motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={active === 0 ? { opacity: 1, y: 0 } : { opacity: 0 }} transition={{ delay: .46 }}><button className="button button-primary" onClick={() => go(3)}>Explore my work <ArrowDown size={16}/></button><a className="button button-outline" href={`mailto:${data.email}`}>Get in touch <ArrowUpRight size={16}/></a></motion.div><motion.div className="hero-socials" initial={{ opacity: 0 }} animate={active === 0 ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: .6 }}><a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><span>Open to learning & opportunities</span></motion.div></div><motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, x: 24 }} animate={active === 0 ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0 }} transition={{ duration: .8, delay: .2, ease }}><div className="portrait-frame"><div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>{!portraitFailed ? <img className="portrait" src="/images/aravind-profile.jpg" alt="Aravind Raju portrait" onError={() => setPortraitFailed(true)}/> : <div className="portrait-placeholder"><span>AR</span><small>Add your photo at<br/>public/images/aravind-profile.jpg</small></div>}<span className="portrait-caption"><i/> {data.location} · Developer</span></div><div className="float-chip chip-code"><Code2 size={15}/> Building with purpose</div><div className="float-chip chip-stack">React <span>·</span> Node.js <span>·</span> MongoDB</div></motion.div><button className="scroll-hint" onClick={() => go(1)}><span>SCROLL TO EXPLORE</span><ChevronDown size={15}/></button></section>
      <section className={`slide ${active === 1 ? 'is-active' : ''}`} aria-hidden={active !== 1} inert={active !== 1}><SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious by" accent="nature." subtitle="I like learning how things work, then building something useful with what I learn."/><div className="about-layout"><motion.div className="about-copy glass" variants={enter} initial="hidden" animate={active === 1 ? 'visible' : 'hidden'}><span className="quote-mark">“</span><p>{data.about}</p><a href={`mailto:${data.email}`} className="text-link">A little more about my work <ArrowRight size={15}/></a></motion.div><div className="stat-grid">{data.stats.map((stat, i) => <motion.div className="stat-card glass" key={stat.label} variants={enter} initial="hidden" animate={active === 1 ? 'visible' : 'hidden'} transition={{ delay: .1 + i * .12 }}><strong>{stat.value}</strong><span>{stat.label}</span></motion.div>)}</div></div></section>
      <section className={`slide ${active === 2 ? 'is-active' : ''}`} aria-hidden={active !== 2} inert={active !== 2}><SectionTitle eyebrow="MY TOOLKIT" title="Skills &" accent="curiosity." subtitle="Tools I use today, and the next things I’m excited to get better at."/><div className="skills-grid">{data.skills.map((group, gi) => <motion.article className="skill-card glass" key={group.group} variants={enter} initial="hidden" animate={active === 2 ? 'visible' : 'hidden'} transition={{ delay: .08 * gi }}><div className="skill-card-heading"><span className="skill-icon">{group.icon}</span><h3>{group.group}</h3></div>{group.skills.map((skill, si) => <div className="skill-row" key={skill.name}><div className="skill-label"><span>{skill.name}</span>{skill.certified && <AwardBadge/>}<span className="skill-percent">{skill.progress}%</span></div><div className="skill-track"><motion.span initial={{ width: 0 }} animate={active === 2 ? { width: `${skill.progress}%` } : { width: 0 }} transition={{ duration: .8, delay: .2 + si * .08, ease }}/></div></div>)}</motion.article>)}</div><motion.div className="exploring-card" initial={{ opacity: 0, y: 14 }} animate={active === 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }} transition={{ delay: .35 }}><span className="explore-spark">✳</span><span><small>ALWAYS LEARNING</small>{data.exploring}</span><ArrowUpRight size={17}/></motion.div></section>
      <section className={`slide ${active === 3 ? 'is-active' : ''}`} aria-hidden={active !== 3} inert={active !== 3}><SectionTitle eyebrow="SELECTED WORK" title="Made with" accent="intention." subtitle="A few projects that helped turn ideas into hands-on learning."/><div className="project-grid">{data.projects.map((project, i) => <motion.article className={`project-card glass ${project.accent}`} key={project.title} variants={enter} initial="hidden" animate={active === 3 ? 'visible' : 'hidden'} transition={{ delay: i * .12 }} whileHover={{ y: -7 }}><div className="project-art"><div className="art-window"><span/><span/><span/><div className="art-lines"><i/><i/><i/></div><div className="art-orb"/></div><span className="project-number">0{i + 1}</span></div><div className="project-info"><small>{project.category}</small><h3>{project.title}<ArrowUpRight size={18}/></h3><p>{project.description}</p><div className="tag-list">{project.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div></div></motion.article>)}</div><div className="slide-footer"><span>More experiments and ideas</span><button className="text-link" onClick={() => go(4)}>More projects <ArrowRight size={15}/></button></div></section>
      <section className={`slide ${active === 4 ? 'is-active' : ''}`} aria-hidden={active !== 4} inert={active !== 4}><SectionTitle eyebrow="MORE EXPLORATIONS" title="Still in" accent="progress." subtitle="Every project is another chance to try a new idea and learn something along the way."/><div className="more-project-list">{data.moreProjects.map((project, i) => <motion.article className="more-project glass" key={project.title} variants={enter} initial="hidden" animate={active === 4 ? 'visible' : 'hidden'} transition={{ delay: i * .12 }}><span className="more-project-no">0{i + 4}</span><div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div></div><ArrowUpRight className="more-project-arrow"/></motion.article>)}</div><div className="note-card"><span className="note-icon">✳</span><p>Good work starts with a question.<br/><span>I’m always open to the next one.</span></p></div></section>
      <section className={`slide ${active === 5 ? 'is-active' : ''}`} aria-hidden={active !== 5} inert={active !== 5}><SectionTitle eyebrow="THE LEARNING SO FAR" title="Grounded in" accent="learning." subtitle="A foundation for the things I’m building next."/><div className="education-wrap">{data.education.map((item, i) => <motion.article className="education-card glass" key={item.course} variants={enter} initial="hidden" animate={active === 5 ? 'visible' : 'hidden'} transition={{ delay: i * .12 }}><span className="education-icon"><Award size={22}/></span><div className="education-copy"><span className="education-period">{item.period}</span><h3>{item.course}</h3><p>{item.field}</p><span className="education-school">{item.school}</span></div><span className="education-status"><i/> Learning journey</span></motion.article>)}</div><motion.div className="education-aside" initial={{ opacity: 0 }} animate={active === 5 ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: .25 }}><span>Learning never really stops</span><span className="aside-line"/><span>2026 — ongoing</span></motion.div></section>
      <section className={`slide certifications-slide ${active === 6 ? 'is-active' : ''}`} aria-hidden={active !== 6} inert={active !== 6}><SectionTitle eyebrow="MILESTONES IN MY LEARNING" title="Certifi" accent="cations." subtitle="Verified learning from Infosys Springboard"/><div className="certification-grid">{data.certificates.map((item, i) => <CertificateCard key={item.title} certificate={item} index={i} onPreview={setCertificate}/>)}</div><p className="verification-note"><Award size={15}/> Each certificate includes a QR code for verification.</p></section>
      <section className={`slide contact-slide ${active === 7 ? 'is-active' : ''}`} aria-hidden={active !== 7} inert={active !== 7}><div className="contact-content"><SectionTitle eyebrow="HAVE A GOOD IDEA?" title="Let’s make" accent="it real." subtitle="I’d love to hear what you’re working on, what you’re learning, or what we could build together."/><motion.a className="contact-email" href={`mailto:${data.email}`} initial={{ opacity: 0, y: 12 }} animate={active === 7 ? { opacity: 1, y: 0 } : { opacity: 0 }} transition={{ delay: .18 }}>{data.email}<ArrowUpRight size={21}/></motion.a><div className="contact-links"><a href="https://github.com/" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href={`mailto:${data.email}`}><Mail size={17}/> Email <ArrowUpRight size={13}/></a></div><motion.div className="contact-bottom" initial={{ opacity: 0 }} animate={active === 7 ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: .3 }}><span>AR<span className="brand-dot">.</span> · {new Date().getFullYear()}</span><span>Made with curiosity <span className="heart">✳</span></span></motion.div></div><div className="contact-decoration" aria-hidden="true"><div className="deco-ring ring-one"/><div className="deco-ring ring-two"/><span>AR</span></div></section>
    </main>
    <footer className="slide-controls"><span className="slide-count"><b>{String(active + 1).padStart(2, '0')}</b><i/> {String(slideIds.length).padStart(2, '0')}</span><div className="progress-line"><span style={{ width: `${(active + 1) / slideIds.length * 100}%` }}/></div><div className="control-buttons"><button className="icon-button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous slide"><ArrowLeft size={16}/></button><button className="icon-button" onClick={() => go(active + 1)} disabled={active === slideIds.length - 1} aria-label="Next slide"><ArrowRight size={16}/></button></div></footer>
    <AnimatePresence>{certificate && <Lightbox certificate={certificate} close={() => setCertificate(null)}/>}</AnimatePresence>
  </div>;
}

function RoleTicker({ roles }) {
  const [index, setIndex] = useState(0);
  useEffect(() => { const timer = setInterval(() => setIndex(i => (i + 1) % roles.length), 2400); return () => clearInterval(timer); }, [roles.length]);
  return <span className="role-ticker"><AnimatePresence mode="wait"><motion.span key={roles[index]} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>{roles[index]}</motion.span></AnimatePresence></span>;
}
