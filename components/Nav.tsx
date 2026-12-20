"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LuArrowUpRight, LuDownload, LuMenu, LuX } from "react-icons/lu";

const links = [
  { href: "#work", label: "Work", id: "work" },
  { href: "#research", label: "Research", id: "research" },
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Nav({ cv }: { cv: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`top-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="top-nav-inner">
        <a href="#top" className="nav-brand" aria-label="Ayushman Praharaj home">
          <span className="nav-avatar">
            <Image
              src="/profile.jpg"
              alt="Ayushman Praharaj"
              width={72}
              height={72}
              priority
              sizes="36px"
            />
          </span>
          <span className="nav-brand-name">Ayushman Praharaj</span>
        </a>

        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav-link${active === l.id ? " is-active" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={cv}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cv"
          >
            View CV <LuArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <LuX size={20} /> : <LuMenu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="nav-drawer">
          <div className="nav-drawer-inner">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-drawer-link${active === l.id ? " is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="nav-drawer-actions">
              <a
                className="btn btn-ink"
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                View CV <LuArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                className="btn btn-glass"
                href={cv}
                download="Ayushman-Praharaj-CV.pdf"
                onClick={() => setOpen(false)}
              >
                <LuDownload size={15} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
