import { useEffect, useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { links } from "@/data/links";
import { asset } from "@/lib/asset";

type Filter = "All" | Category;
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
  return (
    <a className={big ? "pc is-big" : "pc"} href={`#project/${project.slug}`} style={style}>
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

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Jasmine S.C. Chou — Portfolio";
  }, []);

  const shown = projects.filter(project => filter === "All" || project.category === filter);
  const desktop = desktopSpans(shown.length);
  const tablet = tabletColumns(shown.length);

  return (
    <div className="page">
      <SiteHeader current="work" />
      <main className="container">
        <div className="intro">
          <p className="intro-title">Jasmine is a creative technologist and producer.</p>
          <p className="intro-sub">
            Previously in film and TV, with credits on a theatrically-released feature and series on Netflix and HBO Max.
          </p>
          <div className="pills">
            <a className="pill" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="pill" href={links.imdb} target="_blank" rel="noopener noreferrer">IMDb ↗</a>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category">
          {(["All", ...categories] as Filter[]).map(name => (
            <button key={name} type="button" className="filter" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="grid-empty">More projects coming soon.</p>
        ) : (
          <div className="work-grid">
            {shown.map((project, i) => (
              <ProjectCard key={project.slug} project={project} desktop={desktop[i]} tablet={tablet[i]} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
