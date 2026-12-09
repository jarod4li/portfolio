import { about, profile, projects, skills } from "./content";
import { ProjectArt } from "./components/ProjectArt";
import { T } from "./components/T";

const NAV = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function App() {
  const { links } = profile;
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <span className="mark">JR</span>
          {profile.name}
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">
            {profile.role} · <T>{profile.location}</T>
          </p>
          <h1>
            Hi, I'm {profile.name.split(" ")[0]}.<br />
            <span className="accent">I build full-stack software and games.</span>
          </h1>
          <p className="lede">
            <T>{profile.tagline}</T>
          </p>
          <div className="cta">
            <a className="btn primary" href="#projects">
              See my work
            </a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {links.resume && (
              <a className="btn" href={links.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            )}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id} className="project">
                {p.video ? (
                  <div className="art art-video">
                    <video
                      src={p.video.src}
                      poster={p.video.poster}
                      aria-label={p.video.label}
                      controls
                      playsInline
                      preload="none"
                    />
                  </div>
                ) : (
                  <ProjectArt id={p.id} />
                )}
                <div className="body">
                  <p className="kicker">{p.kicker}</p>
                  <h3>
                    <T>{p.title}</T>
                  </h3>
                  <p className="summary">
                    <T>{p.summary}</T>
                  </p>
                  <ul className="highlights">
                    {p.highlights.map((h, i) => (
                      <li key={i}>
                        <T>{h}</T>
                      </li>
                    ))}
                  </ul>
                  <ul className="tags" aria-label="Technologies">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {p.links.length > 0 && (
                    <div className="links">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          className={l.primary ? "btn primary small" : "btn small"}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section narrow">
          <h2>About</h2>
          {about.map((para, i) => (
            <p key={i}>
              <T>{para}</T>
            </p>
          ))}
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skill-group">
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section narrow contact">
          <h2>Contact</h2>
          <p>
            <T>{profile.contactNote}</T>
          </p>
          <div className="cta">
            {links.email && (
              <a className="btn primary" href={`mailto:${links.email}`}>
                Email me
              </a>
            )}
            {links.linkedin && (
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} {profile.name} · Built with React + TypeScript, hosted on Cloudflare ·{" "}
        <a href="https://github.com/jarod4li/portfolio" target="_blank" rel="noreferrer">
          Source
        </a>
      </footer>
    </>
  );
}
