import { useEffect, useRef, useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import { projects, type Project } from "@/data/projects";
import { links } from "@/data/links";
import { asset } from "@/lib/asset";

type Span = [columns: number, rows: number];

/* Card sizes on the 3-column desktop grid. Each pattern fills its rows exactly, so there's never an empty slot. */
const desktopPatterns: Record<number, Span[]> = {
  1: [[3, 1]],
  2: [[2, 1], [1, 1]],
  3: [[2, 2], [1, 1], [1, 1]],
  4: [[2, 1], [1, 1], [1, 1], [2, 1]],
  5: [[2, 2], [1, 1], [1, 1], [1, 1], [2, 1]],
};

function desktopSpans(count: number): Span[] {
  // More than 5 projects: fill in groups of 5, then use the pattern for whatever is left.
  const spans: Span[] = [];
  let left = count;
  while (left > 5) { spans.push(...desktopPatterns[5]); left -= 5; }
  if (left > 0) spans.push(...desktopPatterns[left]);
  return spans;
}

/* Card widths on the 2-column tablet grid: wide cards fix odd counts, and a wide last card staggers even ones. */
function tabletColumns(count: number): number[] {
  return Array.from({ length: count }, (_, i) =>
    i === 0 && count !== 2 ? 2 : i === count - 1 && count % 2 === 0 && count >= 4 ? 2 : 1,
  );
}

function ProjectCard({ project, desktop, tablet }: { project: Project; desktop: Span; tablet: number }) {
  const big = desktop[0] === 2 && desktop[1] === 2;
  const style = { "--c3": `span ${desktop[0]}`, "--r3": `span ${desktop[1]}`, "--c2": `span ${tablet}` } as React.CSSProperties;
  const className = ["pc", big && "is-big", project.lightImage && "is-light"].filter(Boolean).join(" ");
  return (
    <a className={className} href={`#project/${project.slug}`} style={style}>
      <img
        className="pc-img"
        src={asset(project.image)}
        alt={project.alt}
        decoding="async"
        style={project.position ? { objectPosition: project.position } : undefined}
      />
      <div className="pc-shade" aria-hidden="true" />
      <div className="pc-shade2" aria-hidden="true" />
      <div className="pc-text">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <ul className="pc-tags" aria-label="Tags">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </a>
  );
}

const EMAIL = links.email.replace("mailto:", "");
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

/* "Contact me": a small menu so readers without an email app set up can still reach me. */
function ContactMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  function copy() {
    // If the browser blocks copying, the address is still shown below the buttons to select by hand.
    navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {});
  }

  return (
    <div
      ref={box}
      className={open ? "contact is-open" : "contact"}
      onKeyDown={event => event.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        className="pill"
        aria-expanded={open}
        aria-controls="contact-menu"
        onClick={() => { setOpen(!open); setCopied(false); }}
      >
        Contact me
        <svg className="chevron" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>
      {open && (
        <div id="contact-menu" className="contact-menu">
          <a className="menu-item" href={links.email} onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
              <path d="M3 5.5l7 5.5 7-5.5" />
            </svg>
            Open my email app
          </a>
          <a className="menu-item" href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 3.5h5.5V9" />
              <path d="M16.5 3.5L9 11" />
              <path d="M14.5 12v3a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5h3" />
            </svg>
            Write in Gmail
          </a>
          <button type="button" className="menu-item" onClick={copy}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="7" y="7" width="10" height="10" rx="2" />
              <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
            </svg>
            <span aria-live="polite">{copied ? "Copied!" : "Copy email address"}</span>
          </button>
          <p className="contact-address">{EMAIL}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Jasmine S.C. Chou — Portfolio";
  }, []);

  const desktop = desktopSpans(projects.length);
  const tablet = tabletColumns(projects.length);

  return (
    <div className="page">
      <main className="container">
        <header className="work-intro">
          <h1 className="intro-title">
            <strong className="intro-name">Jasmine S.C. Chou</strong> is a creative technologist and producer who turns
            wild ideas into worlds you can play.
          </h1>
          <p className="intro-sub">
            Shaped by a career in film and television, from a feature in theaters to series on{" "}
            <img className="credit-logo is-netflix" src={asset("/images/home/netflix.svg")} alt="Netflix" />
            {" "}and{" "}
            <img className="credit-logo is-hbomax" src={asset("/images/home/hbo-max.svg")} alt="HBO Max" />
          </p>
          <div className="pills">
            <ContactMenu />
            <a className="pill" href={links.imdb} target="_blank" rel="noopener noreferrer">View credits on IMDb</a>
            <a className="pill" href={links.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            <a className="pill" href="#about">Read my story</a>
          </div>
        </header>

        <div className="work-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} desktop={desktop[i]} tablet={tablet[i]} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
