import React, { useEffect, useState } from "react";

const githubUrl = "https://github.com/muhmol";
const linkedInUrl = "https://www.linkedin.com/in/your-profile";
const emailAddress = "your.email@example.com";
const navItems = [
  ["about", "About"],
  ["technology", "Technology"],
  ["work", "Work"],
  ["learning", "Learning"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];

const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "C", "C++", "Java", "JavaScript"].map((name) => [name, "explored"]),
  },
  {
    title: "Web development",
    items: [
      ["HTML", "explored"],
      ["CSS", "explored"],
      ["React", "explored"],
      ["Next.js", "explored"],
      ["ASP.NET Core", "learning"],
    ],
  },
  {
    title: "Development tools",
    items: [
      ["Git", "explored"],
      ["GitHub", "explored"],
      ["Docker", "learning"],
      ["Linux", "learning"],
      ["Visual Studio Code", "explored"],
    ],
  },
  {
    title: "Areas of interest",
    items: [
      ["Backend engineering", "interest"],
      ["Software architecture", "interest"],
      ["Databases", "interest"],
      ["Artificial intelligence", "interest"],
      ["Machine learning", "interest"],
    ],
  },
];

const statusLabels = {
  explored: "Explored",
  learning: "Learning now",
  interest: "Interested in",
};

const projects = [
  {
    summary: "A short description of the problem this project solves, what you built and what you learned.",
    stack: ["Technology", "Technology", "Technology"],
    art: "api",
  },
  {
    summary: "Reserved for a project that is not finished yet.",
    stack: ["Technology", "Technology"],
    art: "data",
  },
  {
    summary: "Reserved for a project that is not finished yet.",
    stack: ["Technology", "Technology"],
    art: "term",
  },
];

const learningTopics = [
  ["ASP.NET Core and C#", "How a request becomes a response, and how MVC keeps the parts of an application apart."],
  ["Backend architecture", "Where logic belongs, and what keeps a codebase easy to change as it grows."],
  ["Database design", "Modelling data so that it stays consistent and is practical to query."],
  ["Software engineering fundamentals", "The ideas that outlast any particular framework: structure, testing and clear code."],
  ["Docker and Linux", "What my code runs on, and how to make it run the same way somewhere else."],
  ["Artificial intelligence integration", "How AI features can fit into real applications in a useful way."],
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3 29 10 16 17 3 10Z" />
      <path d="M3 16l13 7 13-7M3 22l13 7 13-7" />
    </svg>
  );
}

function SystemDiagram() {
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const [pinnedLayer, setPinnedLayer] = useState(null);
  const selectedLayer = hoveredLayer || pinnedLayer;
  const captions = {
    interface: "Interface: what people see and touch.",
    services: "Services: the rules and logic behind each request.",
    data: "Data: what the application needs to remember.",
    system: "System: the machine and tools it all runs on.",
  };
  const layers = [
    { key: "interface", y: 40 },
    { key: "services", y: 130 },
    { key: "data", y: 220 },
    { key: "system", y: 310 },
  ];

  return (
    <figure className={`system${selectedLayer ? " has-focus" : ""}`}>
      <svg viewBox="0 0 440 460" role="img" aria-label="Diagram of a software system as four stacked layers, with a request travelling from the interface down to the operating system">
        <path className="spine" d="M220 95V365" />
        {[...layers].reverse().map(({ key, y }) => (
          <g transform={`translate(0 ${y})`} key={key}>
            <g className={`layer${selectedLayer === key ? " is-active" : ""}`} data-layer={key}>
              <path className="side" d="M40 55 220 140 400 55V69L220 154 40 69Z" />
              <path className="face" d="M220 -30 400 55 220 140 40 55Z" />
              {key === "interface" && (
                <path className="detail" d="M160 39 220 11 300 49 240 77ZM180 58l60-28M148 58l48 23M130 67l48 23" />
              )}
              {key === "services" && (
                <>
                  <path className="detail" d="M130 55 220 20 310 55 220 92ZM130 55h180M220 20v72" />
                  <g className="nodes">
                    <circle cx="130" cy="55" r="6" />
                    <circle cx="220" cy="20" r="6" />
                    <circle cx="310" cy="55" r="6" />
                    <circle cx="220" cy="92" r="6" />
                  </g>
                </>
              )}
              {key === "data" && (
                <path className="detail" d="M120 55l100-47M148 68l100-47M176 81l100-47M204 94l100-47M148 42l84 40M192 21l84 40" />
              )}
              {key === "system" && (
                <path className="detail" d="M160 55 220 27l60 28-60 28ZM190 55l30-14 30 14-30 14Z" />
              )}
            </g>
          </g>
        ))}
        <circle className="packet" cx="220" cy="95" r="5" />
      </svg>
      <ul className="layer-key">
        {layers.map(({ key }) => (
          <li key={key}>
            <button
              type="button"
              data-layer-key={key}
              aria-pressed={pinnedLayer === key}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHoveredLayer(key);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setHoveredLayer(null);
              }}
              onClick={() => setPinnedLayer((selected) => (selected === key ? null : key))}
            >
              {key[0].toUpperCase() + key.slice(1)}
            </button>
          </li>
        ))}
      </ul>
      <figcaption>
        <span aria-hidden="true">$ </span>
        {selectedLayer ? captions[selectedLayer] : "A request passes through every layer."}
      </figcaption>
    </figure>
  );
}

function ProjectArt({ type }) {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {type === "api" && (
        <>
          <path className="art-line" d="M170 200H270M370 200H420V110H470M420 200H470M420 200V290H470" />
          <path className="art-box" d="M70 165h100v70H70zM270 150h100v100H270zM470 80h100v60H470zM470 170h100v60H470zM470 260h100v60H470z" />
          <path className="art-accent" d="M295 185h50M295 200h35M295 215h44" />
        </>
      )}
      {type === "data" && (
        <>
          <path className="art-box" d="M110 90h170v200H110zM360 130h170v180H360z" />
          <path className="art-line" d="M110 130h170M110 170h170M110 210h170M110 250h170M360 170h170M360 215h170M360 260h170" />
          <path className="art-accent" d="M280 150h40v42h40" />
        </>
      )}
      {type === "term" && (
        <>
          <path className="art-box" d="M90 70h460v270H90z" />
          <path className="art-line" d="M90 110h460M125 150h210M125 180h300M125 210h160M125 240h260" />
          <path className="art-accent" d="M125 285h14M155 285h60" />
        </>
      )}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    document.documentElement.classList.add("js");
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const links = [...document.querySelectorAll("[data-section]")];
    const sections = links.map((link) => document.getElementById(link.dataset.section)).filter(Boolean);
    const updateActiveLink = () => {
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top <= line).at(-1);
      links.forEach((link) => {
        if (link.dataset.section === current?.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    updateActiveLink();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer;
    if (!reduceMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add("reveal");
        observer.observe(element);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} data-header>
        <div className="wrap header-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
            <BrandMark />
            <span>Muhammad Molaee</span>
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-bars" aria-hidden="true" />
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
          <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Primary" data-nav>
            <ul>
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a
                    className={id === "contact" ? "nav-cta" : undefined}
                    href={`#${id}`}
                    data-section={id}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex="-1" inert={menuOpen ? "" : undefined}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="status"><span className="status-dot" aria-hidden="true" />COMPUTER ENGINEERING STUDENT</p>
              <h1 id="hero-title">
                <span>Building things.</span>
                <span>Understanding systems.</span>
                <span>Creating what comes next.</span>
              </h1>
              <p className="lead">I'm Muhammad — a computer engineering student passionate about software engineering, backend development, and exploring how technology works.</p>
              <div className="actions">
                <a className="btn btn-primary" href="#work">Explore My Work</a>
                <a className="btn btn-ghost" href="#contact">Get In Touch</a>
              </div>
            </div>
            <SystemDiagram />
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll</span><i aria-hidden="true" /></a>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="wrap grid">
            <p className="section-label">01 / ABOUT</p>
            <div className="section-body" data-reveal>
              <h2 id="about-title">Curiosity drives everything I build.</h2>
              <div className="about-grid">
                <div className="prose">
                  <p className="large">I'm a computer engineering student from Iran, currently in the fifth semester of my bachelor's degree.</p>
                  <p>I like to understand how software works underneath, not only how to use it, and then turn that understanding into practical applications.</p>
                  <p>Right now my attention goes to software architecture, backend engineering and artificial intelligence. There is always a next thing to learn, and that is most of the appeal.</p>
                </div>
                <ol className="timeline">
                  <li><span className="when">2024</span>Started computer engineering studies</li>
                  <li className="now"><span className="when">Now</span>Studying in semester five</li>
                  <li><span className="when">Ongoing</span>Exploring professional software engineering</li>
                  <li><span className="when">Ahead</span>Working toward international career opportunities</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="technology" className="section section-alt" aria-labelledby="technology-title">
          <div className="wrap grid">
            <p className="section-label">02 / TECHNOLOGY</p>
            <div className="section-body" data-reveal>
              <h2 id="technology-title">Tools I explore. Systems I want to master.</h2>
              <ul className="legend" aria-label="What the markers mean">
                {Object.entries(statusLabels).map(([key, label]) => (
                  <li key={key}><i className={`mark mark-${key}`} aria-hidden="true" />{label}</li>
                ))}
              </ul>
              <p className="muted note">These markers describe familiarity and direction, not expert-level proficiency.</p>
              <div className="skill-grid">
                {skillGroups.map((group) => (
                  <article className="skill-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.items.map(([name, status]) => (
                        <li key={name}>
                          <i className={`mark mark-${status}`} aria-hidden="true" />
                          <span>{name}</span>
                          <small>{statusLabels[status]}</small>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="wrap grid">
            <p className="section-label">03 / SELECTED WORK</p>
            <div className="section-body">
              <h2 id="work-title">Learning by building.</h2>
              <div className="projects">
                {projects.map((project) => (
                  <article className="project" data-reveal key={project.art}>
                    <div className="preview">
                      <ProjectArt type={project.art} />
                      <span className="badge">Placeholder</span>
                    </div>
                    <div className="project-info">
                      <h3>Project title</h3>
                      <p>{project.summary}</p>
                      <ul className="stack" aria-label="Technology stack">
                        {project.stack.map((tech, index) => <li key={`${tech}-${index}`}>{tech}</li>)}
                      </ul>
                      <div className="project-links">
                        <span className="unavailable">GitHub: coming soon</span>
                        <span className="unavailable">Live demo: coming soon</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="learning" className="section section-alt" aria-labelledby="learning-title">
          <div className="wrap grid">
            <p className="section-label">04 / CURRENTLY EXPLORING</p>
            <div className="section-body" data-reveal>
              <h2 id="learning-title">Always learning. Always building.</h2>
              <dl className="learning">
                {learningTopics.map(([title, description]) => (
                  <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="journey" className="section" aria-labelledby="journey-title">
          <div className="wrap grid">
            <p className="section-label">05 / THE JOURNEY</p>
            <div className="section-body" data-reveal>
              <h2 id="journey-title">Where I am, and where I'm heading.</h2>
              <div className="journey-grid">
                <div className="education">
                  <h3>Education</h3>
                  <p className="large">Bachelor's degree in Computer Engineering</p>
                  <p className="muted">National University of Skills, Iran</p>
                  <div className="semesters" role="img" aria-label="Currently in semester five of eight">
                    {Array.from({ length: 8 }, (_, index) => {
                      const semester = index + 1;
                      return <span className={semester < 5 ? "done" : semester === 5 ? "current" : ""} key={semester}>{semester}</span>;
                    })}
                  </div>
                  <p className="muted">Currently in semester five of eight</p>
                </div>
                <div>
                  <h3>Ambitions I'm working toward</h3>
                  <ul className="goals">
                    <li>Become a capable software engineer</li>
                    <li>Build real-world applications</li>
                    <li>Develop a strong engineering portfolio</li>
                    <li>Gain professional experience</li>
                    <li>Explore international opportunities, particularly in Germany</li>
                    <li>Continue my academic education</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-alt contact" aria-labelledby="contact-title">
          <div className="wrap grid">
            <p className="section-label">06 / LET'S CONNECT</p>
            <div className="section-body" data-reveal>
              <h2 id="contact-title"><span>Have an interesting idea?</span><span>Let's build something.</span></h2>
              <div className="contact-grid">
                <ul className="contact-links">
                  <li><a href={githubUrl} target="_blank" rel="noopener noreferrer"><span>GitHub</span><small>{githubUrl.replace("https://", "")}</small></a></li>
                  <li><a href={linkedInUrl} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><small>{linkedInUrl.replace("https://www.", "")}</small></a></li>
                  <li><a href={`mailto:${emailAddress}`}><span>Email</span><small>{emailAddress}</small></a></li>
                </ul>
                <form
                  className="contact-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setFormMessage("Your message was not sent: this form isn't connected yet. Please use the email link instead.");
                  }}
                >
                  <label htmlFor="Name">Name</label>
                  <input id="Name" name="Name" type="text" autoComplete="name" maxLength="100" required />
                  <label htmlFor="Email">Email</label>
                  <input id="Email" name="Email" type="email" autoComplete="email" maxLength="200" required />
                  <label htmlFor="Message">Message</label>
                  <textarea id="Message" name="Message" rows="5" maxLength="4000" required />
                  <p className="muted note">This form isn't connected yet, so messages are not sent. Please use the email link for now.</p>
                  <button className="btn btn-primary" type="submit">Send Message</button>
                  <p className="form-result" role="status">{formMessage}</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" inert={menuOpen ? "" : undefined}>
        <div className="wrap footer-inner">
          <div>
            <p className="footer-name">Muhammad Molaee</p>
            <p className="muted">Computer Engineering Student</p>
          </div>
          <ul className="footer-links" aria-label="Social links">
            <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={`mailto:${emailAddress}`}>Email</a></li>
          </ul>
          <p className="muted">&copy; {new Date().getFullYear()} Muhammad Molaee</p>
          <a className="to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}

export default App;
