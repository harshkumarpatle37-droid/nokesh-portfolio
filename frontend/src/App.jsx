import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import './vivid.css';

const projects = [
  { slug: 'blindfolded-rebel-money-matrix', title: 'Blindfolded Rebel in the Money Matrix', category: 'Graphic Design', kind: 'Thumbnail Design', year: '2026', client: 'Personal channel', role: 'Thumbnail designer', tools: 'Photoshop · Illustrator', image: 'b7a4f3c5-aebc-49b2-8bed-1baf225b75a5/thumbnail-1.jpg', description: 'A blindfolded figure tearing through the money matrix.', process: 'Built as a torn-paper collage: the blindfold is real fabric, the eye is a magnified engraving lifted from a hundred-dollar bill. One accent red, high contrast, and a headline that still reads at small sizes.' },
  { slug: 'discipline-over-motivation', title: 'Discipline Over Motivation', category: 'Graphic Design', kind: 'Thumbnail Design', year: '2026', client: 'Personal channel', role: 'Thumbnail designer', tools: 'Photoshop', image: '27a22a55-de55-45ef-ac6a-2218feb8fedd/thumbnail-2.jpg', description: 'Black-and-white portrait with metallic type and a warm rim glow.', process: 'The wordmark splits behind the subject so the figure cuts the type in half. Two ghosted portraits flank the centre for depth without clutter.' },
  { slug: 'untold-secrets-money-mystery', title: 'Untold Secrets: Money & Mystery', category: 'Graphic Design', kind: 'Thumbnail Design', year: '2026', client: 'Personal channel', role: 'Thumbnail designer', tools: 'Photoshop', image: '49854968-f26a-431a-91ab-1d181ee18ea7/thumbnail-3.jpg', description: 'A shush gesture, a torn bill over the eyes, a ruby backdrop.', process: 'Symmetrical composition, one gesture, one prop — the story lands before the title does. Cash piles sit low in frame so the face stays the focal point.' },
  { slug: 'salt-is-live', title: 'SALT Is Live', category: 'Graphic Design', kind: 'Gaming Thumbnail', year: '2026', client: 'Molten Tech', role: 'Thumbnail designer', tools: 'Photoshop · After Effects', image: '06c8143d-a2a0-49c8-800f-6ed89c93b116/thumbnail-4.jpg', description: 'Call of Duty: Mobile live-announcement thumbnail in crystal and ember.', process: 'Armour built from dark crystal with glowing red veins and a lit chest core. The live banner is angled to push the eye straight into the character.' },
  { slug: 'legend-season-elite', title: 'Legend Season Elite', category: 'Graphic Design', kind: 'Gaming Thumbnail', year: '2026', client: 'Personal channel', role: 'Thumbnail designer', tools: 'Photoshop', image: '130c8143d-a2a0-49c8-800f-6ed89c93b116/thumbnail-5.jpg', description: 'Rank-push thumbnail in gold against a midnight sky.', process: 'A golden medal anchors the frame while the character reaches toward it. Volumetric light and drifting sparks carry the depth; the rank text stays readable.' },
  { slug: 'diamond-knight-vs-creeper', title: 'Diamond Knight vs Creeper', category: 'Graphic Design', kind: 'Gaming Thumbnail', year: '2026', client: 'Personal channel', role: 'Thumbnail designer', tools: 'Photoshop', image: '22a2b20e-8bed-4ef2-a70a-e702352e1d25/thumbnail-6.jpg', description: 'A survival scare — real face, blocky armour, looming creeper.', process: 'Live photography composited with blocky models for a jarring shift in scale. Cyan diamond and a gold axe pop against the night forest so the panic reads instantly.' },
  { slug: 'dholera-reel', title: 'Dholera Reel', category: 'Video Editing', kind: 'Video Editing', year: '2026', role: 'Video editor', tools: 'Premiere Pro · After Effects', poster: 'f90b52ce-a3e9-4797-b2c8-4837ecd52adc/Dholera_reel_yellowrock_style.jpg', video: '/vivid/dholera-reel.mp4', description: 'Dholera — a vertical video edit.' },
  { slug: 'fort-worth-new-construction', title: 'Fort Worth New Construction', category: 'Video Editing', kind: 'Video Editing', year: '2026', role: 'Video editor', tools: 'Premiere Pro · After Effects', poster: '7cf5e451-661d-4630-9ef0-347ae4efffcc/fortworth_new_construction_reel.jpg', video: '/vivid/fort-worth-new-construction.mp4', description: 'Fort Worth new construction — a vertical video edit.' },
  { slug: 'fraser-listing-reel', title: 'Fraser Listing Reel', category: 'Video Editing', kind: 'Video Editing', year: '2026', role: 'Video editor', tools: 'Premiere Pro · After Effects', poster: 'b060f431-6f8b-4310-b9fe-5f5f7e8f34c3/fraser_listing_reel_ref_style.jpg', video: '/vivid/fraser-listing-reel.mp4', description: 'Fraser listing — a vertical video edit.' },
  { slug: 'samantha-south-texas', title: 'Samantha · South Texas', category: 'Video Editing', kind: 'Video Editing', year: '2026', role: 'Video editor', tools: 'Premiere Pro · After Effects', poster: '8a671184-780a-4eaf-a444-1341dc899/samantha_south_texas_reel.jpg', video: '/vivid/samantha-south-texas.mp4', description: 'Samantha in South Texas — a vertical video edit.' },
  { slug: 'yourxlleo-motion-profile', title: 'Yourxlleo Motion Profile', category: 'Video Editing', kind: 'Video Editing', year: '2026', role: 'Video editor', tools: 'Premiere Pro · After Effects', poster: '01c414ae-5377-4dbb-9798-9b7766c95694/yourxlleo_motion_profile_reel.jpg', video: '/vivid/yourxlleo-motion-profile.mp4', description: 'Yourxlleo — a vertical motion profile reel.' },
];

const asset = path => path?.startsWith('/') ? path : `https://vivid-cut-portfolio.lovable.app/__l5e/assets-v1/${path}`;

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [useLocation().pathname]);
  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Vivid Cut home"><span>VIVID</span><b>CUT</b></Link>
      <button className="menu-button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="main-nav" className={open ? 'nav-open' : ''} aria-label="Main navigation">
        <NavLink to="/#work">Work</NavLink>
        <NavLink to="/#about">About</NavLink>
        <NavLink to="/#services">Services</NavLink>
        <Link className="nav-cta" to="/#contact">Let&apos;s talk <span>↗</span></Link>
      </nav>
    </header>
  );
}

function ArrowLink({ to = '#', children, dark = false }) {
  return <Link to={to} className={`arrow-link${dark ? ' dark' : ''}`}><span>{children}</span><i>↗</i></Link>;
}

function Home() {
  const [filter, setFilter] = useState('All');
  const [contactStatus, setContactStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  useEffect(() => {
    document.title = 'Nokesh Portfolio — Nokesh Patle';
  }, []);

  async function submitInquiry(event) {
    event.preventDefault();
    setSubmitting(true);
    setContactStatus({ type: 'idle', message: '' });

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

    try {
      const response = await fetch(`${apiUrl}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        setContactStatus({
          type: 'error',
          message: result.message || 'Unable to send your inquiry. Please try again.',
        });
        return;
      }

      form.reset();
      setContactStatus({ type: 'success', message: result.message });
    } catch (error) {
      console.error('Failed to submit contact inquiry:', error);
      setContactStatus({
        type: 'error',
        message: 'Could not reach the server. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="kicker"><span /> Graphic Designer &amp; Video Editor — India</p>
            <h1>Quiet design.<br /><em>Sharp cuts.</em></h1>
            <p className="hero-lede">Visuals that let the story breathe. Thoughtful identities and cinematic edits for brands, creators and ambitious ideas.</p>
            <div className="hero-actions">
              <ArrowLink to="#work">View selected work</ArrowLink>
              <Link className="text-link" to="#contact">Let&apos;s work together</Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Featured project artwork">
            <div className="hero-art-main">
              <img src={asset(projects[0].image)} alt={projects[0].title} />
            </div>
            <div className="hero-art-small">
              <img src={asset(projects[6].poster)} alt={projects[6].title} />
            </div>
            <p><span>01</span> Selected portfolio</p>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading">
            <div><p className="kicker"><span /> Selected work</p><h2>2025 — 2026</h2></div>
            <div className="filters" aria-label="Project categories">
              {['All', 'Graphic Design', 'Video Editing'].map(name => (
                <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)} aria-pressed={filter === name}>{name}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {visible.map((project, index) => (
              <article className={`project-card ${index === 0 && filter === 'All' ? 'featured' : ''}`} key={project.slug}>
                <Link to={`/projects/${project.slug}`} className="project-image" aria-label={`View ${project.title}`}>
                  <img src={asset(project.image || project.poster)} alt={project.title} loading="lazy" />
                  <span className="view-project">View project <b>↗</b></span>
                </Link>
                <div className="project-meta">
                  <div><h3>{project.title}</h3><p>{project.description}</p></div>
                  <p className="category">{project.category}<span>{project.year}</span></p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="kicker"><span /> About</p>
          <div className="about-grid">
            <h2>I&apos;m Nokesh,<br /><em>a designer and editor.</em></h2>
            <div className="about-copy">
              <p>I believe less is usually more. I help brands and artists find a clear visual voice — on paper and on screen.</p>
              <p>My work balances restraint with impact: purposeful composition, direct messaging and cinematic pacing.</p>
              <ArrowLink to="#contact" dark>Start a conversation</ArrowLink>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div><p className="kicker"><span /> Services</p><h2>How I can help.</h2></div>
            <p>Identity, motion and editing — shaped around a clear idea.</p>
          </div>
          <div className="services-grid">
            {[
              ['01', 'Brand Identity', 'Logos, color systems and guidelines that hold together.', 'Logo · Identity · Guidelines'],
              ['02', 'Print & Poster', 'Typographic layouts for posters, packaging and editorial.', 'Posters · Packaging · Editorial'],
              ['03', 'Video Editing', 'Story-driven cuts for music videos, ads and reels.', 'Commercial · Social · Reel'],
              ['04', 'Color & Motion', 'Color grading, titles and motion graphics.', 'Grade · Titles · Motion'],
            ].map(([number, title, text, details]) => (
              <article className="service-card" key={title}>
                <div className="service-number">{number}</div>
                <h3>{title}</h3><p>{text}</p>
                <div className="service-bottom"><small>{details}</small><Link to="#contact" aria-label={`Discuss ${title}`}>↗</Link></div>
              </article>
            ))}
          </div>
        </section>

        <section className="tools-section">
          <p className="kicker"><span /> Tools &amp; workflow</p>
          <div className="tools-row">{['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'DaVinci Resolve'].map(tool => <span key={tool}>{tool}</span>)}</div>
          <div className="process">
            {[['01', 'Discover'], ['02', 'Concept'], ['03', 'Create'], ['04', 'Refine'], ['05', 'Deliver']].map(([n, label]) => <div key={n}><b>{n}</b><span>{label}</span></div>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro"><p className="kicker"><span /> Contact</p><h2>Have a project<br />in mind?</h2></div>
          <form className="contact-form" onSubmit={submitInquiry}>
            <label>Name<input name="name" type="text" required maxLength="100" placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required maxLength="254" placeholder="you@email.com" /></label>
            <label>Service<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Brand Identity</option><option>Print & Poster</option><option>Video Editing</option><option>Color & Motion</option></select></label>
            <label>Budget <span>(optional)</span><input name="budget" type="text" maxLength="100" placeholder="Project budget" /></label>
            <label className="full">Project details<textarea name="details" required maxLength="5000" rows="4" placeholder="Tell me about the project" /></label>
            <button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send inquiry'} <i>↗</i></button>
            {contactStatus.message && <p className={`form-feedback ${contactStatus.type}`} role={contactStatus.type === 'error' ? 'alert' : 'status'}>{contactStatus.message}</p>}
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  useEffect(() => { if (project) document.title = `${project.title} — Nokesh Portfolio`; }, [project]);
  if (!project) return <main className="not-found"><p>Project not found.</p><Link to="/">Back to portfolio</Link></main>;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="detail-page">
      <Link className="back-link" to="/#work">← All work</Link>
      <header className="detail-header"><p className="kicker"><span /> {project.kind} · {project.year}</p><h1>{project.title}</h1><p>{project.description}</p></header>
      <div className={`detail-media ${project.category === 'Video Editing' ? 'video-media' : ''}`}>
        {project.category === 'Video Editing'
          ? <video
              controls
              muted={false}
              playsInline
              preload="metadata"
              poster={asset(project.poster)}
              onPlay={event => {
                event.currentTarget.muted = false;
                if (event.currentTarget.volume === 0) event.currentTarget.volume = 0.8;
              }}
            >
              <source src={asset(project.video)} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          : <img src={asset(project.image)} alt={project.title} />}
      </div>
      <div className="detail-info">
        <dl>{project.client && <><dt>Client</dt><dd>{project.client}</dd></>}<dt>Role</dt><dd>{project.role}</dd><dt>Tools</dt><dd>{project.tools}</dd></dl>
        {project.process && <div className="detail-process"><p>{project.process}</p></div>}
      </div>
      <Link className="next-project" to={`/projects/${next.slug}`}><small>Next project</small><strong>{next.title}</strong><b>→</b></Link>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand"><Link className="wordmark" to="/"><span>VIVID</span><b>CUT</b></Link><p>Graphic design and cinematic editing.</p></div>
      <nav aria-label="Footer navigation"><Link to="/#work">Work</Link><Link to="/#about">About</Link><Link to="/#services">Services</Link><Link to="/#contact">Contact</Link></nav>
      <div className="footer-contact"><a href="mailto:hello@nokeshpatle.com">hello@nokeshpatle.com</a><p>© 2026 Nokesh Patle</p></div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<main className="not-found"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
      </Routes>
    </>
  );
}
