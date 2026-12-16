import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroLoader from "./components/IntroLoader";
import ParticleBust from "./components/ParticleBust";
import {
  faqs,
  processSteps,
  profile,
  projects,
  services,
  skills,
  type ProjectCategory,
  type PortfolioProject,
} from "./data/portfolio";
import { usePortfolioMotion } from "./hooks/usePortfolioMotion";

const loaderSessionKey = "kapish-portfolio-intro-seen";
const navigationSections = [
  ["About", "about"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["Case study", "case-study"],
  ["Skills", "skills"],
  ["History", "history"],
  ["Process", "process"],
  ["Awards", "certificates"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;
const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Website",
  "Full-stack",
  "E-commerce",
  "Details needed",
];
const initials = profile.name
  .split(/\s+/)
  .map((part) => part[0])
  .join("");

function SplitLine({ text, accent = false }: { text: string; accent?: boolean }) {
  return (
    <span className={`split-line${accent ? " split-line--accent" : ""}`} aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <span className="split-char" key={`${character}-${index}`}>
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}

function AnimatedHeading({
  id,
  firstLine,
  secondLine,
  accessibleLabel,
  size = "large",
}: {
  id: string;
  firstLine: string;
  secondLine: string;
  accessibleLabel: string;
  size?: "large" | "medium";
}) {
  return (
    <h2
      className={`split-heading split-heading--${size}`}
      id={id}
      aria-label={accessibleLabel}
    >
      <SplitLine text={firstLine} />
      <SplitLine text={secondLine} accent />
    </h2>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60%" },
    );

    navigationSections.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const renderLinks = (mobile = false) =>
    navigationSections.map(([label, id], index) => (
      <a
        key={id}
        className={activeSection === id ? "is-active" : ""}
        href={`#${id}`}
        aria-current={activeSection === id ? "location" : undefined}
        onClick={() => mobile && setMenuOpen(false)}
      >
        {mobile && <span>0{index + 1}</span>}
        {label}
        {mobile && <b aria-hidden="true">↗</b>}
      </a>
    ));

  return (
    <header className="site-nav">
      <a className="brand-mark" href="#home" aria-label={`${profile.name}, home`}>
        {initials}
        <span>★</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {renderLinks()}
      </nav>
      <a className="nav-contact" href="#contact">
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
        <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
      </button>
      {menuOpen && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {renderLinks(true)}
        </nav>
      )}
    </header>
  );
}

function ProjectVisual({ project }: { project: PortfolioProject }) {
  if (project.image) {
    return (
      <div className="project-visual">
        <img
          src={project.image}
          alt={`${project.name} website screenshot`}
          loading="lazy"
        />
        <span className="visual-caption">LIVE PROJECT PREVIEW</span>
      </div>
    );
  }

  return (
    <div
      className={`project-visual placeholder-visual placeholder-${project.number}`}
      role="img"
      aria-label={`Original decorative artwork placeholder for ${project.name}`}
    >
      <span className="placeholder-sun" aria-hidden="true" />
      <span className="placeholder-orbit" aria-hidden="true" />
      <span className="placeholder-copy">
        PROJECT {project.number}
        <strong>ARTWORK NEEDED</strong>
      </span>
      <span className="visual-caption">PLACEHOLDER · DETAILS NEEDED</span>
    </div>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const noDetails = project.placeholder === true;
  return (
    <article
      className={`project-card${noDetails ? " project-card--placeholder" : ""}`}
      aria-label={`${project.name}${noDetails ? ", details needed" : ""}`}
    >
      <ProjectVisual project={project} />
      <div className="project-card-content">
        <div className="project-card-topline">
          <span>{project.number} / {project.category}</span>
          {noDetails && <span className="details-needed">DETAILS NEEDED</span>}
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <dl className="project-facts">
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Solution</dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{project.contribution}</dd>
          </div>
          <div>
            <dt>Results</dt>
            <dd>{project.result}</dd>
          </div>
        </dl>
        <div className="project-bottom">
          <div>
            <span className="micro-label">TECH</span>
            {project.stack.length ? (
              <ul className="tech-tags">
                {project.stack.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            ) : (
              <p className="missing-data">Technology list not provided.</p>
            )}
          </div>
          <div className="project-links">
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer">
                Live site <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="missing-data">Live link needed</span>
            )}
            {project.source ? (
              <a href={project.source} target="_blank" rel="noreferrer">
                Source <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="missing-data">Code link not provided</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function Ticker() {
  const tickerItems = skills.flatMap((group) => group.items);
  return (
    <section className="skills-ticker" id="ticker" aria-label="Technology ticker">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul
            className="ticker-group"
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {tickerItems.map((skill, index) => (
              <li key={`${copy}-${skill}-${index}`}>
                {skill}<span aria-hidden="true">✳</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function ProjectFilters({
  activeFilter,
  onChange,
}: {
  activeFilter: "All" | ProjectCategory;
  onChange: (filter: "All" | ProjectCategory) => void;
}) {
  return (
    <div className="project-filters" aria-label="Filter projects">
      {filters.map((filter) => (
        <button
          className={activeFilter === filter ? "filter-active" : ""}
          type="button"
          key={filter}
          aria-pressed={activeFilter === filter}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const replyTo = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nReply to: ${replyTo}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Your name
        <input autoComplete="name" name="name" required />
      </label>
      <label>
        Your email
        <input
          autoComplete="email"
          name="email"
          type="email"
          required
        />
      </label>
      <label>
        What would you like to discuss?
        <textarea name="message" rows={4} required />
      </label>
      <button className="button-pop" type="submit">
        Prepare email <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note" aria-live="polite">
        {sent
          ? "Your email app should open with the message ready to send."
          : "This opens your default email app; no message is stored on this site."}
      </p>
    </form>
  );
}

export default function CyberPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [showLoader, setShowLoader] = useState(
    () => sessionStorage.getItem(loaderSessionKey) !== "seen",
  );
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [activeRole, setActiveRole] = useState(0);

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          activeFilter === "All" || project.category === activeFilter,
      ),
    [activeFilter],
  );

  const completeLoader = useCallback(() => {
    sessionStorage.setItem(loaderSessionKey, "seen");
    setShowLoader(false);
    window.requestAnimationFrame(() =>
      rootRef.current?.querySelector<HTMLElement>(".hero-actions a")?.focus({
        preventScroll: true,
      }),
    );
  }, []);

  usePortfolioMotion(
    rootRef,
    !showLoader,
    visibleProjects.map((project) => project.number).join(","),
  );

  useEffect(() => {
    document.title = `${profile.name} — Creative Frontend & Full-Stack Developer`;
    const intro = rootRef.current?.querySelector(".hero-content");
    intro?.classList.add("intro-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActiveRole((role) => (role + 1) % profile.roleTitles.length),
      3600,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (showLoader) return;
    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(refresh);
  }, [showLoader, activeFilter]);

  const handleFilter = (filter: "All" | ProjectCategory) => {
    setActiveFilter(filter);
  };

  return (
    <>
      <div className="site-shell" ref={rootRef}>
        <div className="paper-grain" aria-hidden="true" />
        <div className="ambient-layer" aria-hidden="true">
          <span className="ambient-blob ambient-blob--one" />
          <span className="ambient-blob ambient-blob--two" />
          <span className="ambient-star ambient-star--one">✳</span>
          <span className="ambient-star ambient-star--two">✦</span>
          <svg
            className="ambient-chain parallax-layer"
            data-parallax="26"
            viewBox="0 0 90 360"
            aria-hidden="true"
          >
            <path
              d="M45 8 C70 8 70 38 45 38 C20 38 20 68 45 68 C70 68 70 98 45 98 C20 98 20 128 45 128 C70 128 70 158 45 158 C20 158 20 188 45 188 C70 188 70 218 45 218 C20 218 20 248 45 248 C70 248 70 278 45 278 C20 278 20 308 45 308 C70 308 70 338 45 338"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
            />
            <path
              d="M45 8 C70 8 70 38 45 38 C20 38 20 68 45 68 C70 68 70 98 45 98 C20 98 20 128 45 128 C70 128 70 158 45 158 C20 158 20 188 45 188 C70 188 70 218 45 218 C20 218 20 248 45 248 C70 248 70 278 45 278 C20 278 20 308 45 308 C70 308 70 338 45 338"
              fill="none"
              stroke="rgba(255,255,255,.82)"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="scroll-progress" aria-hidden="true">
          <span className="scroll-progress-fill" />
        </div>
        <Navigation />
        <main>
          <section className="hero" id="home" aria-labelledby="hero-title" data-hue="300">
            <div className="hero-wash" aria-hidden="true" />
            <div className="hero-kicker">
              <span>INDEPENDENT DEVELOPER</span>
              <span className="kicker-star" aria-hidden="true">✳</span>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
            <div className="hero-grid">
              <div className="hero-content">
                <p className="eyebrow">{profile.focus}</p>
                <h1 id="hero-title">
                  <span>{profile.name.split(" ")[0]}</span>
                  <span className="name-last">
                    {profile.name.split(" ").slice(1).join(" ")}
                    <span className="name-period">.</span>
                  </span>
                </h1>
                <div className="role-window" aria-label={profile.roleTitles[activeRole]}>
                  {profile.roleTitles.map((role, index) => (
                    <span
                      className={`role-word${index === activeRole ? " role-current" : ""}`}
                      key={role}
                      aria-hidden="true"
                    >
                      {role}
                    </span>
                  ))}
                </div>
                <p className="hero-pitch">
                  I build thoughtful interfaces and complete web applications.
                </p>
                <div className="hero-actions">
                  <a className="button-pop" href="#projects">
                    See my work <span aria-hidden="true">↘</span>
                  </a>
                  <a className="text-action" href="#about">
                    About me <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <p className="hero-role">
                  <span className="status-dot" aria-hidden="true" />
                  {profile.role} <i>at</i> {profile.experience.company}
                </p>
              </div>
              <div className="hero-art">
                <div className="art-glow" aria-hidden="true" />
                <div className="art-orbit orbit-outer" aria-hidden="true" />
                <div className="art-orbit orbit-inner" aria-hidden="true" />
                <div className="art-sparkle sparkle-one" aria-hidden="true">✦</div>
                <div className="art-sparkle sparkle-two" aria-hidden="true">✳</div>
                <div className="art-sparkle sparkle-three" aria-hidden="true">✦</div>
                <span className="art-note note-top" aria-hidden="true">
                  COLOR STUDY / 01
                </span>
                <ParticleBust />
                <span className="art-note note-bottom" aria-hidden="true">
                  A FACE IN FLUX ↗
                </span>
              </div>
            </div>
            <a className="hero-scroll" href="#ticker">
              <span>Scroll to explore</span>
              <span aria-hidden="true">↓</span>
            </a>
            <span className="hero-index" aria-hidden="true">KB—001 / 2026</span>
          </section>

          <Ticker />

          <section
            className="about section-wrap"
            id="about"
            aria-labelledby="about-title"
            data-hue="325"
          >
            <div className="section-label">
              <span>01 / ABOUT</span>
              <span>A HUMAN, NOT A HEADLINE</span>
            </div>
            <div className="about-grid">
              <div className="about-heading">
                <p className="eyebrow">A BIT ABOUT ME</p>
                <AnimatedHeading
                  id="about-title"
                  firstLine="Making the web"
                  secondLine="feel more human."
                  accessibleLabel="Making the web feel more human."
                />
                <span className="scribble-arrow parallax-star" aria-hidden="true">
                  ↘
                </span>
              </div>
              <div className="about-copy reveal-up">
                <p>{profile.bio}</p>
                <p>
                  I enjoy the space where design and engineering meet: shaping
                  clear interfaces, building the systems behind them, and
                  sweating the details that make a product easier to use.
                </p>
                <a className="underlined-link" href={`mailto:${profile.email}`}>
                  Get to know me <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="quick-facts reveal-up" aria-label="Quick facts">
              <div className="fact">
                <span className="fact-icon fact-pink" aria-hidden="true">✳</span>
                <span>Currently</span>
                <strong>{profile.role}</strong>
              </div>
              <div className="fact">
                <span className="fact-icon fact-orange" aria-hidden="true">↗</span>
                <span>Based in</span>
                <strong>{profile.location}</strong>
              </div>
              <div className="fact">
                <span className="fact-icon fact-blue" aria-hidden="true">✦</span>
                <span>Into</span>
                <strong>Interfaces &amp; full-stack builds</strong>
              </div>
            </div>
            <div className="learning-note reveal-up">
              <span className="micro-label">LEARNING NOW</span>
              <p>{profile.learningNow}</p>
            </div>
          </section>

          <section
            className="services section-wrap"
            id="services"
            aria-labelledby="services-title"
            data-hue="35"
          >
            <div className="section-label">
              <span>02 / SERVICES</span>
              <span>WHAT I CAN HELP BUILD</span>
            </div>
            <div className="section-intro">
              <p className="eyebrow">LET’S MAKE SOMETHING USEFUL</p>
              <AnimatedHeading
                id="services-title"
                firstLine="Good ideas,"
                secondLine="built with care."
                accessibleLabel="Good ideas, built with care."
              />
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article
                  className={`service-card service-${service.color}`}
                  key={service.number}
                >
                  <span className="service-number">{service.number}</span>
                  <span className="service-spark" aria-hidden="true">✳</span>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <a href="#contact">
                    Talk about this <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section
            className="projects-section section-wrap"
            id="projects"
            aria-labelledby="projects-title"
            data-hue="275"
          >
            <div className="section-label">
              <span>03 / PROJECT INDEX</span>
              <span>REAL WORK + CLEARLY MARKED OPEN SLOTS</span>
            </div>
            <div className="projects-heading">
              <div>
                <p className="eyebrow">SELECTED WORK / 01—06</p>
                <AnimatedHeading
                  id="projects-title"
                  firstLine="Things I’ve"
                  secondLine="put into the world."
                  accessibleLabel="Things I’ve put into the world."
                />
              </div>
              <p className="intro-note reveal-up">
                Project details and results are shown as provided; missing
                information is labelled rather than assumed.
              </p>
            </div>
            <ProjectFilters activeFilter={activeFilter} onChange={handleFilter} />
            <div className="projects-rail">
              <div className="project-track">
                {visibleProjects.map((project) => (
                  <ProjectCard project={project} key={project.number} />
                ))}
              </div>
            </div>
            <p className="project-hint">
              <span aria-hidden="true">↔</span>
              Scroll to move through the project archive
            </p>
          </section>

          <section
            className="case-study section-wrap"
            id="case-study"
            aria-labelledby="case-study-title"
            data-hue="18"
          >
            <div className="section-label">
              <span>04 / FEATURED CASE STUDY</span>
              <span>NAM SOFTWARE SOLUTIONS</span>
            </div>
            <div className="case-grid">
              <div className="case-copy">
                <p className="eyebrow">COMPANY WEBSITE / SEO</p>
                <AnimatedHeading
                  id="case-study-title"
                  firstLine="A business"
                  secondLine="built for the web."
                  accessibleLabel="A business built for the web."
                  size="medium"
                />
                <p className="case-summary">
                  I independently developed the NAM Software Solutions website
                  and worked on its SEO. The specific brief, detailed process,
                  and measured results were not provided, so this case study
                  keeps those items explicit.
                </p>
                <a
                  className="underlined-link"
                  href={profile.experience.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit the live site <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="case-art">
                <img
                  src="/previews/nam-software.jpg"
                  alt="NAM Software Solutions homepage preview"
                  loading="lazy"
                />
                <span className="case-stamp">INDEPENDENT<br />DEVELOPMENT</span>
                <span className="case-star" aria-hidden="true">✳</span>
              </div>
            </div>
            <div className="case-facts reveal-up">
              <div>
                <span>MY ROLE</span>
                <strong>Independent website development</strong>
              </div>
              <div>
                <span>TECH</span>
                <strong>Angular · TypeScript · SCSS</strong>
              </div>
              <div>
                <span>SEO</span>
                <strong>SEO optimization work</strong>
              </div>
              <div>
                <span>MEASURED OUTCOME</span>
                <strong>No verified metrics supplied</strong>
              </div>
            </div>
          </section>

          <section
            className="skills section-wrap"
            id="skills"
            aria-labelledby="skills-title"
            data-hue="230"
          >
            <div className="section-label">
              <span>05 / TOOLKIT</span>
              <span>TOOLS I REACH FOR</span>
            </div>
            <div className="skills-grid">
              <div className="skills-intro">
                <p className="eyebrow">CURIOUS BY DEFAULT</p>
                <AnimatedHeading
                  id="skills-title"
                  firstLine="My kind of"
                  secondLine="toolbox."
                  accessibleLabel="My kind of toolbox."
                />
                <p className="reveal-up">
                  A practical set of technologies for building responsive
                  interfaces and full-stack applications.
                </p>
              </div>
              <div className="skill-groups">
                {skills.map((group) => (
                  <article
                    className={`skill-card accent-${group.color}`}
                    key={group.category}
                  >
                    <h3>{group.category}</h3>
                    <ul>
                      {group.items.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                    <span className="skill-star" aria-hidden="true">✳</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="history section-wrap"
            id="history"
            aria-labelledby="history-title"
            data-hue="300"
          >
            <div className="section-label">
              <span>06 / EXPERIENCE + EDUCATION</span>
              <span>THE TIMELINE SO FAR</span>
            </div>
            <div className="section-intro">
              <p className="eyebrow">WORK &amp; LEARNING</p>
              <AnimatedHeading
                id="history-title"
                firstLine="A little"
                secondLine="history."
                accessibleLabel="A little history."
              />
            </div>
            <div className="history-list">
              <div className="timeline-track" aria-hidden="true">
                <span className="timeline-fill" />
              </div>
              <article className="timeline-item">
                <span className="timeline-stop" aria-hidden="true">✳</span>
                <div className="timeline-date">
                  {profile.experience.since} — Present
                </div>
                <div className="timeline-body">
                  <span className="micro-label">PROFESSIONAL EXPERIENCE</span>
                  <h3>{profile.experience.title}</h3>
                  <p className="timeline-organization">
                    {profile.experience.company}
                  </p>
                  <p>
                    Frontend development, responsive interfaces, website
                    development and maintenance, and full-stack application
                    work.
                  </p>
                  <a
                    className="underlined-link"
                    href={profile.experience.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Company website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
              <article className="timeline-item">
                <span className="timeline-stop" aria-hidden="true">✦</span>
                <div className="timeline-date">{profile.education.dates}</div>
                <div className="timeline-body">
                  <span className="micro-label">EDUCATION</span>
                  <h3>{profile.education.degree}</h3>
                  <p className="timeline-organization">
                    {profile.education.institution}
                  </p>
                  <p>{profile.education.mode}</p>
                </div>
              </article>
            </div>
          </section>

          <section
            className="process section-wrap"
            id="process"
            aria-labelledby="process-title"
            data-hue="42"
          >
            <div className="section-label">
              <span>07 / PROCESS</span>
              <span>FROM IDEA TO LAUNCH</span>
            </div>
            <div className="section-intro">
              <p className="eyebrow">A CLEAR WAY THROUGH</p>
              <AnimatedHeading
                id="process-title"
                firstLine="Make it make"
                secondLine="sense first."
                accessibleLabel="Make it make sense first."
              />
            </div>
            <div className="process-grid">
              {processSteps.map(([number, name, description]) => (
                <article className="process-card reveal-up" key={number}>
                  <span className="process-number">{number}</span>
                  <span className="process-icon" aria-hidden="true">
                    {number === "01" ? "◎" : number === "02" ? "↗" : number === "03" ? "✳" : "✦"}
                  </span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            className="certificates section-wrap"
            id="certificates"
            aria-labelledby="certificates-title"
            data-hue="270"
          >
            <div className="section-label">
              <span>08 / CREDENTIALS</span>
              <span>ACHIEVEMENTS + CERTIFICATES</span>
            </div>
            <div className="credential-grid">
              <div>
                <p className="eyebrow">NO MADE-UP BADGES</p>
                <AnimatedHeading
                  id="certificates-title"
                  firstLine="Proof over"
                  secondLine="decoration."
                  accessibleLabel="Proof over decoration."
                  size="medium"
                />
              </div>
              <div className="credential-content reveal-up">
                <article className="achievement-card">
                  <span className="achievement-mark" aria-hidden="true">✦</span>
                  <div>
                    <span className="micro-label">PROJECT CONTRIBUTION</span>
                    <h3>NAM Software Solutions website</h3>
                    <p>
                      Independently developed the website and worked on SEO
                      optimization.
                    </p>
                  </div>
                </article>
                <div className="empty-credential">
                  <span className="micro-label">CERTIFICATES</span>
                  <p>
                    No certificate details provided. Add certificate name,
                    issuer, date, and a verification link here.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            className="faq section-wrap"
            id="faq"
            aria-labelledby="faq-title"
            data-hue="320"
          >
            <div className="section-label">
              <span>09 / FAQ</span>
              <span>THE QUICK ANSWERS</span>
            </div>
            <div className="faq-grid">
              <div>
                <p className="eyebrow">GOOD QUESTION</p>
                <AnimatedHeading
                  id="faq-title"
                  firstLine="Before we"
                  secondLine="get started."
                  accessibleLabel="Before we get started."
                  size="medium"
                />
              </div>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>
                      <span className="faq-number">0{index + 1}</span>
                      {faq.question}
                      <span className="faq-toggle" aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section
            className="contact section-wrap"
            id="contact"
            aria-labelledby="contact-title"
            data-hue="285"
          >
            <div className="contact-spark parallax-star" aria-hidden="true">✳</div>
            <div className="section-label">
              <span>10 / CONTACT</span>
              <span>YOUR TURN</span>
            </div>
            <div className="contact-grid">
              <div>
                <p className="eyebrow">HAVE SOMETHING GOOD IN MIND?</p>
                <AnimatedHeading
                  id="contact-title"
                  firstLine="Let’s make"
                  secondLine="something matter."
                  accessibleLabel="Let’s make something matter."
                />
                <p className="contact-email-intro">
                  Or write directly:{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </div>
              <div className="contact-side">
                <ContactForm />
                <div className="social-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                  {profile.linkedin && (
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {profile.resume ? (
                    <a href={profile.resume} download>
                      Download résumé <span aria-hidden="true">↓</span>
                    </a>
                  ) : (
                    <span className="missing-social">
                      Résumé link not provided
                    </span>
                  )}
                </div>
              </div>
            </div>
            <footer className="site-footer">
              <a className="brand-mark" href="#home" aria-label="Back to top">
                {initials}<span>★</span>
              </a>
              <span>MADE BY {profile.name.toUpperCase()}</span>
              <a href="#home">BACK TO TOP ↑</a>
            </footer>
          </section>
        </main>
      </div>
      {showLoader && <IntroLoader onComplete={completeLoader} />}
    </>
  );
}
