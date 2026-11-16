import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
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

/* Project page: centered title, hero, facts, then the story with a sticky "On this page" menu. */
export default function ProjectLayout({ title, lede, hero, facts, factsLayout = "normal", sections, intro, children }: Props) {
  const active = useActiveSection(sections.map(s => s.id));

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
    <div className="page">
      <SiteHeader size="large" current="work" />
      <main className="container project">
        <div className="project-top">
          <a className="back-link" href="#work">← Back to work</a>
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

export function Step({ media, title, children, flipped }: { media: ReactNode; title: string; children: ReactNode; flipped?: boolean }) {
  return (
    <li className={flipped ? "step is-flipped" : "step"}>
      <div className="step-media">{media}</div>
      <div className="step-text">
        <p className="step-title">{title}</p>
        <p>{children}</p>
      </div>
    </li>
  );
}

/* "01", "02"… */
export const num = (index: number) => String(index + 1).padStart(2, "0");
