import { useEffect, type ReactNode } from "react";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import KeepExploring from "./KeepExploring";

type Meta = { label: string; value: ReactNode };

/* Every project page: nav, the page's own content, "Keep Exploring" cards, footer. */
export default function ProjectPage({ title, more, children }: { title: string; more: string[]; children: ReactNode }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} — Jasmine S.C. Chou`;
  }, [title]);
  return (
    <div className="page">
      <SiteNav current="work" />
      <main>{children}</main>
      <KeepExploring slugs={more} />
      <SiteFooter />
    </div>
  );
}

/* Full-bleed hero picture that drifts slowly. */
export function StageHero({ src, alt, position }: { src: string; alt: string; position?: string }) {
  return (
    <section className="stage" aria-label="Hero">
      <img className="stage-img" src={src} alt={alt} style={position ? { objectPosition: position } : undefined} />
      <div className="stage-shade" aria-hidden="true" />
    </section>
  );
}

/* The framed box with the title, one-line summary and project facts. */
export function TitleBand({ title, lede, meta, overlap = true }: { title: string; lede: string; meta: Meta[]; overlap?: boolean }) {
  const box = (
    <div className="band-box">
      <div className="band">
        <h1 className="stage-title">{title}</h1>
        <div className="band-side">
          <p className="band-lede">{lede}</p>
          <dl className={meta.length === 3 ? "band-meta is-3" : "band-meta"}>
            {meta.map(m => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
  return overlap ? <div className="wrap band-wrap">{box}</div> : <div className="boxed">{box}</div>;
}
