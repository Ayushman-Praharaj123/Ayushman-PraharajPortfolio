import { LuArrowUpRight } from "react-icons/lu";
import {
  profile,
  education,
  skillGroups,
  spokenLanguages,
  research,
  projects,
  achievements,
} from "@/lib/data";
import ContactActions from "./ContactActions";

function ProjectCoverArt({ index }: { index: number }) {
  if (index === 0) {
    // Revora: revenue recovery upward curve & subtle bars
    return (
      <svg className="cover-art" viewBox="0 0 480 270" fill="none" aria-hidden="true">
        <g stroke="rgba(255,255,255,0.1)" strokeWidth="1">
          <line x1="0" y1="68" x2="480" y2="68" />
          <line x1="0" y1="136" x2="480" y2="136" />
          <line x1="0" y1="204" x2="480" y2="204" />
        </g>
        <g fill="rgba(255,255,255,0.12)">
          <rect x="64" y="168" width="28" height="72" rx="4" />
          <rect x="128" y="152" width="28" height="88" rx="4" />
          <rect x="192" y="160" width="28" height="80" rx="4" />
          <rect x="256" y="118" width="28" height="122" rx="4" />
          <rect x="320" y="92" width="28" height="148" rx="4" />
          <rect x="384" y="54" width="28" height="186" rx="4" fill="rgba(255,255,255,0.22)" />
        </g>
        <path
          d="M40 190 L142 146 L206 154 L270 112 L334 86 L398 46"
          stroke="rgba(255,255,255,0.88)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="398" cy="46" r="5" fill="#ffffff" />
      </svg>
    );
  }

  if (index === 1) {
    // IVision: subtle predictive pulse waveform
    return (
      <svg className="cover-art" viewBox="0 0 480 270" fill="none" aria-hidden="true">
        <g stroke="rgba(255,255,255,0.11)" strokeWidth="1">
          <line x1="0" y1="90" x2="480" y2="90" />
          <line x1="0" y1="135" x2="480" y2="135" />
          <line x1="0" y1="180" x2="480" y2="180" />
          <line x1="120" y1="0" x2="120" y2="270" />
          <line x1="240" y1="0" x2="240" y2="270" />
          <line x1="360" y1="0" x2="360" y2="270" />
        </g>
        <path
          d="M0 135 L110 135 L134 135 L154 108 L174 162 L198 64 L220 182 L242 135 L292 135 L312 118 L334 135 L480 135"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="198" cy="64" r="14" stroke="rgba(255,255,255,0.32)" strokeWidth="1.5" />
        <circle cx="198" cy="64" r="4.5" fill="#ffffff" />
      </svg>
    );
  }

  if (index === 2) {
    // GUARD-X BeetleDrone: precision LiDAR concentric radar rings
    return (
      <svg className="cover-art" viewBox="0 0 480 270" fill="none" aria-hidden="true">
        <g stroke="rgba(255,255,255,0.16)" strokeWidth="1">
          <circle cx="290" cy="126" r="38" />
          <circle cx="290" cy="126" r="76" />
          <circle cx="290" cy="126" r="114" />
          <circle cx="290" cy="126" r="152" strokeDasharray="4 6" />
          <line x1="120" y1="126" x2="460" y2="126" />
          <line x1="290" y1="0" x2="290" y2="270" />
        </g>
        <path d="M290 126 L388 64" stroke="rgba(255,90,31,0.92)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="388" cy="64" r="5" fill="#ff5a1f" />
        <circle cx="290" cy="126" r="4" fill="#ffffff" />
        <circle cx="238" cy="82" r="3" fill="rgba(255,255,255,0.7)" />
      </svg>
    );
  }

  // All Odisha Labour Union Application: clean connected network nodes
  return (
    <svg className="cover-art" viewBox="0 0 480 270" fill="none" aria-hidden="true">
      <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.5">
        <line x1="110" y1="88" x2="240" y2="126" />
        <line x1="142" y1="178" x2="240" y2="126" />
        <line x1="240" y1="126" x2="352" y2="74" />
        <line x1="240" y1="126" x2="386" y2="156" />
        <line x1="352" y1="74" x2="386" y2="156" />
        <line x1="110" y1="88" x2="248" y2="48" />
        <line x1="248" y1="48" x2="352" y2="74" />
      </g>
      <g fill="rgba(255,255,255,0.88)">
        <circle cx="240" cy="126" r="8" />
        <circle cx="110" cy="88" r="5" fill="rgba(255,255,255,0.68)" />
        <circle cx="142" cy="178" r="5" fill="rgba(255,255,255,0.68)" />
        <circle cx="248" cy="48" r="4.5" fill="rgba(255,255,255,0.62)" />
        <circle cx="352" cy="74" r="6" />
        <circle cx="386" cy="156" r="5" fill="rgba(255,255,255,0.72)" />
      </g>
      <circle cx="240" cy="126" r="22" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
    </svg>
  );
}

const coverClasses = [
  "cover-revora",
  "cover-ivision",
  "cover-guardx",
  "cover-union",
];

export function Projects() {
  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Selected Work</h2>
          <p className="section-sub serif-italic">Research prototypes &amp; full-stack systems</p>
        </div>

        <div className="work-grid">
          {projects.map(({ name, role, summary, points, tags, links }, i) => (
            <article key={name} className="work-card">
              <div className={`cover ${coverClasses[i % coverClasses.length]}`}>
                <ProjectCoverArt index={i} />
                <span className="cover-index">{String(i + 1).padStart(2, "0")}</span>
                <div className="cover-glass-bar">
                  <strong>{role}</strong>
                  <span className="serif-italic">{tags.slice(0, 2).join(" · ")}</span>
                </div>
              </div>

              <div className="work-body">
                <h3 className="work-title">{name}</h3>
                <p className="work-summary">{summary}</p>

                {points.length > 0 && (
                  <details className="work-details">
                    <summary>Key details</summary>
                    <ul className="work-points">
                      {points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </details>
                )}

                <div className="work-foot">
                  <span className="work-tags">{tags.slice(0, 3).join(" · ")}</span>
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-link"
                    >
                      GitHub <LuArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-more">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="work-more-link serif-italic"
          >
            View all repositories on GitHub <LuArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="research-section">
      <div className="container">
        <div className="research-grid">
          <div>
            <p className="research-kicker serif-italic">Research &amp; Leadership</p>
            <h2 className="research-title">{research.title}</h2>
            <div className="research-meta">
              <div>{research.org}</div>
              <span>{research.duration} · {research.guide}</span>
            </div>
          </div>

          <ul className="research-list">
            {research.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="recognition-block">
          <h3 className="recognition-title">Recognition &amp; Activities</h3>
          <ul className="recognition-list">
            {achievements.map((a) => (
              <li key={a} className="recognition-item">{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-row">
          <h2 className="about-label">About</h2>
          <div className="about-prose">
            {profile.summary.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="about-row">
          <h2 className="about-label">Education</h2>
          <div className="edu-grid">
            {education.map((e) => (
              <div key={e.school} className="edu-card">
                <strong>{e.school}</strong>
                <span>{e.degree}</span>
                <span className="edu-meta">
                  {[e.period, e.result].filter(Boolean).join(" · ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div id="skills" className="about-row">
          <h2 className="about-label">Skills</h2>
          <div>
            <div className="skills-grid">
              {skillGroups.map((g) => (
                <div key={g.title} className="skill-group">
                  <h3>{g.title}</h3>
                  <ul className="skill-list">
                    {g.items.map(({ name, icon: Icon }) => (
                      <li key={name} className="skill-item">
                        <Icon size={13} aria-hidden="true" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="spoken-note serif-italic">
              Languages: {spokenLanguages}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterContact() {
  return (
    <footer id="contact" className="contact-footer">
      <div className="container">
        <div className="ticket">
          <h2 className="ticket-title serif-italic">Let&apos;s build something real.</h2>
          <p className="ticket-sub">
            Open to research and applied ML internships where I can learn from senior scientists and contribute to real products.
          </p>

          <ContactActions email={profile.email} cv={profile.cv} />

          <p className="ticket-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>

        <div className="footer-row">
          <div className="footer-name">Ayushman Praharaj</div>
          <nav aria-label="Footer" className="footer-links">
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#about">About</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer">CV</a>
          </nav>
        </div>

        <div className="footer-copy">
          <span>&copy; {new Date().getFullYear()} Ayushman Praharaj</span>
          <span className="serif-italic">{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
