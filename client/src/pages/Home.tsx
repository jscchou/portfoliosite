import { useEffect, useRef, useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import { projects, type Project } from "@/data/projects";
import { links } from "@/data/links";
import { asset } from "@/lib/asset";

const EMAIL = links.email.replace("mailto:", "");

/* "Contact me": opens the visitor's mail app. Browsers can't tell us whether one is set up,
   so the address is also copied, and if the page still has focus shortly after (no app came up),
   we say so. If copying is blocked, the address is shown instead so it can be selected by hand. */
function ContactButton() {
  const [note, setNote] = useState<"" | "copied" | "show">("");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function onClick() {
    timers.current.forEach(clearTimeout);
    setNote("");
    let copied = false;
    navigator.clipboard?.writeText(EMAIL).then(() => { copied = true; }, () => {});
    let left = false;
    const onBlur = () => { left = true; };
    window.addEventListener("blur", onBlur, { once: true });
    document.addEventListener("visibilitychange", onBlur, { once: true });
    timers.current.push(window.setTimeout(() => {
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onBlur);
      if (left) return; // a mail app took over
      setNote(copied ? "copied" : "show");
      timers.current.push(window.setTimeout(() => setNote(""), 4000));
    }, 900));
    // Let the default mailto: navigation happen.
  }

  return (
    <span className="contact">
      <a className="boxlink is-primary" href={links.email} onClick={onClick}>Contact me</a>
      <span className={note ? "contact-note is-on" : "contact-note"} role="status" aria-live="polite">
        {note === "copied" && <>Email copied: {EMAIL}</>}
        {note === "show" && <>Email me at {EMAIL}</>}
      </span>
    </span>
  );
}

type Span = [columns: number, rows: number];

/* Card sizes on the 3-column desktop grid. Each pattern fills its rows exactly, so there's never an empty slot. */
const desktopPatterns: Record<number, Span[]> = {
  1: [[3, 1]],
  2: [[2, 1], [1, 1]],
  3: [[2, 2], [1, 1], [1, 1]],
  4: [[2, 1], [1, 1], [1, 1], [2, 1]],
  5: [[2, 2], [1, 1], [1, 1], [1, 1], [2, 1]],
  6: [[2, 2], [1, 1], [1, 1], [1, 2], [2, 1], [2, 1]],
};

function desktopSpans(count: number): Span[] {
  // More than 6 projects: fill in groups of 5, then use the pattern for whatever is left.
  const spans: Span[] = [];
  let left = count;
  while (left > 6) { spans.push(...desktopPatterns[5]); left -= 5; }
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
        style={{ objectPosition: project.position, imageRendering: project.pixelated ? "pixelated" : undefined }}
      />
      <div className="pc-shade" aria-hidden="true" />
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

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Jasmine S.C. Chou — Portfolio";
  }, []);

  const desktop = desktopSpans(projects.length);
  const tablet = tabletColumns(projects.length);

  return (
    <div className="page">
      <main className="wide">
        <header className="intro">
          <h1 className="intro-title">
            <strong>Jasmine Chou</strong>&nbsp;is a creative producer and technologist <br />who loves making big ideas playable.
          </h1>
          <p className="intro-sub">
            Produced for film and television, from a feature in theaters to series on{" "}
            <img className="credit-logo is-netflix" src={asset("/images/home/netflix.svg")} alt="Netflix" />
            {" "}and{" "}
            <img className="credit-logo is-hbomax" src={asset("/images/home/hbo-max.svg")} alt="HBO Max" />
          </p>
        </header>

        <div className="intro-links">
          <ContactButton />
          <a className="boxlink" href={links.imdb} target="_blank" rel="noopener noreferrer">View credits on IMDb ↗</a>
          <a className="boxlink" href={links.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
          <a className="boxlink" href="#about">Read my story →</a>
        </div>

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
