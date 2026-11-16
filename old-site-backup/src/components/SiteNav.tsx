import { projects } from "@/data/projects";

export type NavPage = "home" | "work" | "about" | null;

/* Home · Work (hover for a list of projects) · About. The page you are on is bold. */
export default function SiteNav({ current }: { current: NavPage }) {
  const firstProject = projects.find(project => project.slug);
  return (
    <nav className="header-nav" aria-label="Main navigation">
      <a href="#home" className={current === "home" ? "is-current" : undefined} aria-current={current === "home" ? "page" : undefined}>
        Home
      </a>
      <div className="nav-work">
        <a
          href={firstProject ? `#project/${firstProject.slug}` : "#home"}
          className={current === "work" ? "is-current" : undefined}
          aria-current={current === "work" ? "page" : undefined}
          aria-haspopup="true"
        >
          Work
        </a>
        <ul className="nav-dropdown">
          {projects.map(project => (
            <li key={project.title}>
              {project.slug ? <a href={`#project/${project.slug}`}>{project.title}</a> : <span>{project.title}</span>}
            </li>
          ))}
        </ul>
      </div>
      <a href="#about" className={current === "about" ? "is-current" : undefined} aria-current={current === "about" ? "page" : undefined}>
        About
      </a>
    </nav>
  );
}
