import { useEffect, useRef, useState } from 'react';

const expertise = [
  { number: '01', title: 'Frontend Engineering', items: ['JavaScript', 'TypeScript', 'React.js', 'HTML & CSS'] },
  { number: '02', title: 'API Integration', items: ['REST APIs', 'Backend integration', 'Frontend integration'] },
  { number: '03', title: 'Interface Design', items: ['Responsive layouts', 'Accessible UI', 'Product experiences'] },
  { number: '04', title: 'Developer Tools', items: ['Git / GitHub', 'Copilot prompting', 'Iterative delivery'] },
];

const services = [
  'Responsive websites & landing pages',
  'Product interfaces & SaaS dashboards',
  'Learning and community platforms',
  'Frontend and API integration',
];

const projects = [
  {
    name: 'Aarogya-Drishti',
    type: 'Healthcare platform',
    image: '/assets/projects/aarogya-drishti.png',
    url: 'https://aarogya-frontend-8jkx.onrender.com/',
    alt: 'Aarogya-Drishti patient welcome page',
    description: 'A multilingual patient and community health platform for screening support and care navigation.',
    tags: ['React', 'Health tech', 'Responsive UI'],
  },
  {
    name: 'Body Care Gym',
    type: 'Fitness website',
    image: '/assets/projects/gym-site.png',
    url: 'https://gym-site-frontend-t5m7.vercel.app/',
    alt: 'Body Care Gym homepage with fitness programs and membership links',
    description: 'A responsive website for Body Care Gym, showcasing fitness programs, membership options, and contact information.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
  },
  {
    name: 'CourseNest',
    type: 'Learning platform',
    image: '/assets/projects/coursenest.png',
    url: 'https://online-course-frontend-cmjs.onrender.com',
    alt: 'CourseNest learning platform registration preview',
    description: 'A course platform interface designed to help learners create an account and find a path to grow.',
    tags: ['React', 'Authentication UI', 'Forms'],
  },
  {
    name: 'Split',
    type: 'Shared expense dashboard',
    image: '/assets/projects/split.jpeg',
    url: 'https://split-ruby-five.vercel.app/',
    alt: 'Shared project screenshot supplied for the Split app',
    description: 'A household bill sharing experience with a clear view of balances, upcoming bills, and activity.',
    tags: ['React', 'Dashboard', 'API integration'],
  },
  {
    name: 'Fanora',
    type: 'Earlier project · Creator platform',
    image: null,
    visual: 'fanora',
    url: 'https://fanora-1.onrender.com/',
    description: 'A creator-focused platform for publishing, discovery, and community interaction.',
    tags: ['Web platform', 'Creator tools', 'Community'],
  },
  {
    name: 'Araku Webpage',
    type: 'Earlier project · Static travel website',
    image: null,
    visual: 'araku',
    url: 'https://araku-webpage.onrender.com',
    description: 'A static Araku Valley website built with HTML and CSS, without a backend.',
    tags: ['HTML', 'CSS', 'Static website'],
  },
];

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading" data-reveal="left">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const modalCloseRef = useRef(null);

  const moveSection = (direction) => {
    const sections = ['home', 'about', 'expertise', 'projects', 'build', 'contact'];
    const marker = window.scrollY + window.innerHeight * 0.35;
    const current = sections.reduce((active, id, index) => (
      document.getElementById(id)?.offsetTop <= marker ? index : active
    ), 0);
    const next = Math.max(0, Math.min(sections.length - 1, current + direction));
    document.getElementById(sections[next])?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    document.documentElement.classList.add('js-motion');
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const previouslyFocused = document.activeElement;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
      if (event.key === 'Tab') {
        event.preventDefault();
        modalCloseRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    modalCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      previouslyFocused?.focus?.();
    };
  }, [activeProject]);

  return (
    <>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Aravind Raju Sobha home">ARAVIND<span>.</span></a>
          <div className="nav-links" aria-label="Main links">
            <a href="#about">About</a><a href="#expertise">Expertise</a><a href="#projects">Projects</a><a href="#build">What I Build</a><a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-drawer" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </nav>
        <div className={`drawer-backdrop${menuOpen ? ' is-open' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
        <aside className={`mobile-drawer${menuOpen ? ' is-open' : ''}`} id="mobile-drawer" aria-hidden={!menuOpen} inert={!menuOpen}>
          <div className="drawer-links">
            <p className="eyebrow">Navigate</p>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a><a href="#build" onClick={() => setMenuOpen(false)}>What I Build</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
          <div className="drawer-aside"><span className="drawer-brand">ARAVIND<span>.</span></span><p>Frontend developer building thoughtful digital products.</p><a href="#contact" onClick={() => setMenuOpen(false)}>Let’s create something ↗</a></div>
        </aside>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy" data-reveal="left">
            <p className="eyebrow"><span className="status-dot" /> Frontend developer · Portfolio</p>
            <h1><span className="hero-giant-name">ARAVIND.</span><span className="hero-role">Frontend Developer &amp; Product Interface Builder</span></h1>
            <p className="hero-intro">I build approachable web experiences that bring clear design and reliable technology together.</p>
            <ul className="hero-highlights"><li><span>＋</span> Responsive product interfaces</li><li><span>＋</span> Practical API integration</li><li><span>＋</span> Thoughtful user experiences</li></ul>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="/assets/resume.txt" download>Download resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-line" /> Open to building thoughtful digital products</div>
          </div>

          <div className="portrait-wrap" data-reveal="right">
            <div className="portrait-backdrop" />
            <div className="portrait-frame">
              <div className="portrait-fallback" aria-hidden="true" />
              <img src="/assets/profile.jpg" alt="Portrait of the portfolio owner" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
            </div>
            <div className="portrait-name"><span>ARAVIND RAJU SOBHA</span><small>Frontend Developer</small></div>
            <div className="portrait-float-tag portrait-float-tag-top" aria-hidden="true">React <span>✳</span></div>
            <div className="portrait-float-tag portrait-float-tag-bottom" aria-hidden="true">Design <span>✦</span> Build</div>
            <div className="portrait-caption"><span className="caption-dot" /> Building for the web</div>
          </div>
          <aside className="hero-stats" data-reveal="bottom"><p className="eyebrow">A quick overview</p><div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Featured projects</span></div><div><strong>{expertise.reduce((total, group) => total + group.items.length, 0)}</strong><span>Core capabilities</span></div><div><strong>01</strong><span>Focus: useful interfaces</span></div></aside>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="about-grid">
            <div className="about-photo" data-reveal="left"><img src="/assets/profile.jpg" alt="Aravind Raju Sobha" /><span>Aravind Raju Sobha</span></div>
            <div className="about-detail" data-reveal="bottom">
              <p className="eyebrow">A little about me</p><h2>Good work starts with understanding people.</h2>
              <p className="about-lead">I enjoy turning complex ideas into simple, useful digital experiences.</p>
              <p>I work across frontend development and API integration, shaping responsive interfaces that feel clear on every screen. I value careful details, readable code, and steady collaboration from the first sketch to the final polish.</p>
              <ul className="principles-list"><li>Start with the person using the product.</li><li>Keep interfaces clear and accessible.</li><li>Build in small, reliable steps.</li></ul>
              <a className="about-round-cta" href="#build">Build your product <span>↗</span></a>
              <a className="text-link" href="#contact">Tell me about your project <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell" id="expertise">
          <SectionHeading eyebrow="Core expertise" title="The tools behind thoughtful products." copy="A practical mix of interface engineering, integration, and product thinking." />
          <div className="skills-grid">
            {expertise.map((group, index) => (
              <article className="skill-card expertise-card" data-reveal="bottom" style={{ '--delay': `${index * 80}ms` }} key={group.number}>
                <span className="expertise-number">{group.number}</span><h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section-shell" id="projects">
          <SectionHeading eyebrow="Selected work" title="A few things I’ve helped bring to life." copy="A mix of product interfaces, community tools, and learning experiences." />

          <div className="projects-grid" data-reveal="right" role="region" aria-label="Featured projects">
            {projects.map((project, index) => (
              <article className="project-card" style={{ '--delay': `${index * 180}ms` }} key={project.name}>
                {project.image ? (
                  <button className="project-image-wrap project-image-button" type="button" onClick={() => setActiveProject(project)} aria-label={`View ${project.name} project image`}>
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <span className="image-open-hint">View project image <span aria-hidden="true">↗</span></span>
                  </button>
                ) : (
                  <div className={`project-image-wrap project-placeholder project-placeholder-${project.visual}`} aria-hidden="true"><span>{project.name}</span><i>Earlier project</i></div>
                )}
                <div className="project-content">
                  <div className="project-title-row"><div><p className="project-type">{project.type}</p><h3>{project.name}</h3></div>{project.url ? <a className="project-arrow" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live preview`}>↗</a> : <button className="project-arrow" type="button" onClick={() => setActiveProject(project)} aria-label={`Open ${project.name} preview`}>↗</button>}</div>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.name} technologies`}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  {project.url && <a className="live-preview-link" href={project.url} target="_blank" rel="noreferrer">Live Preview <span aria-hidden="true">↗</span></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="build-section section-shell" id="build">
          <SectionHeading eyebrow="What I build" title="Digital products with a clear purpose." copy="From first impression to useful everyday workflows, I shape responsive web experiences around real user needs." />
          <div className="services-list">{services.map((service, index) => <article className="service-row" data-reveal="bottom" style={{ '--delay': `${index * 75}ms` }} key={service}><span>{String(index + 1).padStart(2, '0')}</span><h3>{service}</h3><span className="service-mark">↗</span></article>)}</div>
        </section>

        <section className="resume-band section-shell" data-reveal="bottom">
          <div><p className="eyebrow">More about my experience</p><h2>Let’s make the next thing meaningful.</h2></div>
          <a className="button button-light" href="/assets/resume.txt" download>Download resume <span aria-hidden="true">↓</span></a>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-copy" data-reveal="bottom">
            <p className="eyebrow">FEEL FREE TO CONTACT</p>
            <h2>Have a good idea?<br /><span>Let’s build it.</span></h2>
            <p>I’m interested in useful products, thoughtful interfaces, and good collaboration.</p>
            <a className="contact-email" href="mailto:aravindrajusobh@gmail.com">aravindrajusobh@gmail.com</a>
            <a className="button button-primary" href="/assets/resume.txt" download>Download resume <span aria-hidden="true">↓</span></a>
            <div className="social-links">
              <a href="https://github.com/aravindrajusobha-lang" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/aravind-raju-sobha-075a0a3b7" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://www.instagram.com/avi_documentaries" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://github.com/aravindrajusobha-lang" target="_blank" rel="noreferrer">Connects AI ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#home">ARAVIND<span>.</span></a><p>Designed with care · © {new Date().getFullYear()} Aravind Raju Sobha</p><a href="#home">Back to top ↑</a></footer>

      <nav className="section-controls" aria-label="Quick section navigation">
        <button type="button" onClick={() => moveSection(-1)} aria-label="Go to previous section">← <span>Back</span></button>
        <span className="section-controls-divider" aria-hidden="true" />
        <button type="button" onClick={() => moveSection(1)} aria-label="Go to next section"><span>Next</span> →</button>
      </nav>

      {activeProject && (
        <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button ref={modalCloseRef} className="modal-close" type="button" aria-label="Close project preview" onClick={() => setActiveProject(null)}>×</button>
            <img src={activeProject.image} alt={activeProject.alt} />
            <div className="modal-caption"><div><p className="project-type">{activeProject.type}</p><h2 id="project-modal-title">{activeProject.name}</h2><p>{activeProject.description}</p></div></div>
          </section>
        </div>
      )}
    </>
  );
}
