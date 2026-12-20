import Image from "next/image";
import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="hero-role serif-italic">
            {profile.role} · {profile.location}
          </p>
          <h1 className="hero-title">
            Ayushman
            <br />
            Praharaj
          </h1>
          <p className="hero-lead">{profile.tagline}</p>

          <div className="hero-actions">
            <a
              className="btn btn-ink"
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              View CV <LuArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              className="btn btn-glass"
              href={profile.cv}
              download="Ayushman-Praharaj-CV.pdf"
            >
              <LuDownload size={15} aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="hero-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub <LuArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <LuArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href="#contact">Email me</a>
          </div>
        </div>

        <figure className="hero-portrait-card">
          <Image
            src="/profile.jpg"
            alt="Portrait of Ayushman Praharaj"
            width={900}
            height={1200}
            priority
            sizes="(max-width: 900px) 100vw, 360px"
          />
          <figcaption className="portrait-glass">
            <strong>NIST University</strong>
            <span className="serif-italic">B.Tech AI &amp; ML</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
