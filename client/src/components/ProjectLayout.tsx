import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { asset } from "@/lib/asset";

type Props = {
  title: string;
  lede: string;
  /* The big image or video under the title. */
  hero?: ReactNode;
  /* Label/value pairs shown under the hero, e.g. ["Year", "2026"]. */
  facts: [string, ReactNode][];
  /* "wide" spreads the facts across four columns (used when there is a long Team entry). */
  factsLayout?: "normal" | "wide";
  /* The sections listed in the "On this page" menu; each needs a matching <Section id>. */
  sections: { id: string; label: string }[];
  /* Anything shown between the title and the hero (e.g. the Dig A Verse puzzle). */
  intro?: ReactNode;
  children: ReactNode;
};

/* Highlights the section currently in view in the "On this page" menu. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids.join("|")]);
  return active;
}

/* Shows the floating "Scroll to see how I made it" button once the section just above the
   "Process & documentation" divider is fully on screen, and hides it once the divider is reached. */
function useProcessCue() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    function update() {
      const divider = document.getElementById("process");
      const above = divider?.previousElementSibling;
      if (!divider || !above) return setShow(false);
      const h = window.innerHeight;
      setShow(above.getBoundingClientRect().bottom <= h && divider.getBoundingClientRect().top >= h * 0.35);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return show;
}

/* The header and "Back to work" stay pinned at the top while scrolling. This measures how much screen
   height they take, so the "On this page" menu and section jumps can sit just below them. */
function usePinnedHeight() {
  const header = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState({ header: 59, total: 108 });
  useEffect(() => {
    const h = header.current, b = back.current;
    if (!h || !b || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const header = h.offsetHeight + parseFloat(getComputedStyle(h).top || "0");
      setHeight({ header, total: header + b.offsetHeight });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(h);
    observer.observe(b);
    measure();
    return () => observer.disconnect();
  }, []);
  return { headerRef: header, backRef: back, headerHeight: height.header, totalHeight: height.total };
}

/* Project page: centered title, hero, facts, then the story with a sticky "On this page" menu. */
export default function ProjectLayout({ title, lede, hero, facts, factsLayout = "normal", sections, intro, children }: Props) {
  const active = useActiveSection(sections.map(s => s.id));
  const showCue = useProcessCue();
  const pinned = usePinnedHeight();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} — Jasmine S.C. Chou`;
  }, [title]);

  // The page address (#project/…) picks the page, so menu links scroll instead of changing it.
  function jumpTo(event: React.MouseEvent, id: string) {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="page" style={{ "--header-h": `${pinned.headerHeight}px`, "--bar-h": `${pinned.totalHeight}px` } as CSSProperties}>
      <div ref={pinned.headerRef} className="project-bar">
        <SiteHeader size="large" current="work" />
      </div>
      <div ref={pinned.backRef} className="container back-row">
        <a className="back-link" href="#work">← Back to work</a>
      </div>
      <main className="container project">
        <div className="project-top">
          <div className="project-head">
            <h1>{title}</h1>
            <p>{lede}</p>
          </div>
        </div>

        {intro}
        {hero}

        <dl className={factsLayout === "wide" ? "facts is-wide" : "facts"}>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="project-body">
          <nav className="toc" aria-label="On this page">
            <p className="eyebrow">On this page</p>
            <ul>
              {sections.map(section => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={active === section.id ? "true" : undefined}
                    onClick={event => jumpTo(event, section.id)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <article className="story">{children}</article>
        </div>
      </main>
      <button
        type="button"
        className={showCue ? "float-cue" : "float-cue is-hidden"}
        aria-hidden={!showCue}
        tabIndex={showCue ? 0 : -1}
        onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth", block: "start" })}
      >
        Scroll to see how I made it
        <svg className="cue-arrow" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 4v12" />
          <path d="M5 11l5 5 5-5" />
        </svg>
      </button>
      <SiteFooter />
    </div>
  );
}

/* A story section (Overview, Key decisions, Outcome…). Give it an id to list it in the "On this page" menu. */
export function Section({ id, title, children }: { id?: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className="story-section">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

type FigureProps = {
  /* Path inside client/public, e.g. "/images/flying-kiwi/screenshot-1.jpg". Leave out (with no video) to show a gray placeholder. */
  src?: string;
  /* A video (path inside client/public). "loop" clips autoplay silently; otherwise the video gets play controls. */
  video?: string;
  loop?: boolean;
  /* Controls videos start muted; set this to start one with sound on (e.g. a narrated video). */
  withSound?: boolean;
  alt: string;
  caption?: ReactNode;
  /* Shape of the frame, e.g. "4 / 3". Leave out to use the image's own shape. */
  ratio?: string;
  hero?: boolean;
  small?: boolean;
  /* Extra styles for the image itself, e.g. { objectPosition: "45% center" }. */
  mediaStyle?: CSSProperties;
  /* Hero only: the widest it may get (px), and how much screen height to leave for the header and title (px). */
  heroMax?: number;
  heroOffset?: number;
};

/* "936 / 526" → 1.78 */
function ratioNumber(ratio?: string) {
  const [w, h] = (ratio ?? "3 / 2").split("/").map(Number);
  return w && h ? w / h : 1.5;
}

export function Figure({ src, video, loop, alt, caption, ratio, hero, small, mediaStyle, withSound, heroMax = 1224, heroOffset = 200 }: FigureProps) {
  const style: CSSProperties = { aspectRatio: ratio, height: ratio ? undefined : "auto", ...mediaStyle };
  let media: ReactNode;
  if (video) {
    media = loop ? (
      <video src={asset(video)} aria-label={alt} autoPlay muted loop playsInline preload="metadata" style={style} />
    ) : (
      <video src={asset(video)} aria-label={alt} controls muted={!withSound} playsInline preload="metadata" style={{ ...style, objectFit: "contain" }} />
    );
  } else if (src) {
    media = <img src={asset(src)} alt={alt} loading={hero ? "eager" : "lazy"} decoding="async" style={style} />;
  } else {
    media = (
      <div className="placeholder" role="img" aria-label={`Image placeholder: ${alt}`} style={{ aspectRatio: ratio ?? "370 / 208" }}>
        [Image] {alt}
      </div>
    );
  }
  const className = ["figure", hero && "is-hero", small && "is-small"].filter(Boolean).join(" ");
  return (
    <figure
      className={className}
      style={hero ? { width: `min(100%, ${heroMax}px, calc((100vh - ${heroOffset}px) * ${ratioNumber(ratio).toFixed(2)}))` } : undefined}
    >
      {media}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* Rows of media + short text, alternating sides. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="steps">{children}</ol>;
}

export function Step({ media, title, children, flipped, extra }: { media: ReactNode; title: string; children: ReactNode; flipped?: boolean; extra?: ReactNode }) {
  return (
    <li className={flipped ? "step is-flipped" : "step"}>
      <div className="step-media">{media}</div>
      <div className="step-text">
        <p className="step-title">{title}</p>
        <p>{children}</p>
        {extra}
      </div>
    </li>
  );
}

/* Splits the story into what the project is (above) and how it was made (below). Pages with this divider get the floating scroll button. */
export function ProcessDivider() {
  return (
    <div id="process" className="process-divider">
      <p>Process &amp; documentation</p>
    </div>
  );
}

/* "01", "02"… */
export const num = (index: number) => String(index + 1).padStart(2, "0");
