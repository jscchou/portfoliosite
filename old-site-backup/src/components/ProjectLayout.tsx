import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

/* Shared frame for every project page: header on top, project menu on the left (25%), project content on the right (75%). */
export default function ProjectLayout({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader current="work" />

      <div className="pj-layout">
        <aside className="pj-sidebar">
          <a className="pj-sidebar-back" href="#home"><ArrowLeft size={14} strokeWidth={1.3} /> All work</a>
          <nav aria-label="Projects">
            <ul>
              {projects.map(project => (
                <li key={project.title}>
                  {project.slug ? (
                    <a
                      href={`#project/${project.slug}`}
                      className={project.slug === active ? "active" : undefined}
                      aria-current={project.slug === active ? "page" : undefined}
                    >
                      {project.title}
                    </a>
                  ) : (
                    <span className="pending">{project.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className="pj-page">{children}</main>
      </div>
      <SiteFooter />
    </div>
  );
}
