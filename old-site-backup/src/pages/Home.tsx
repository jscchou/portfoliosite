import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import SiteHeader from "@/components/SiteHeader";
import { asset } from "@/lib/asset";

type Section = "work" | "about" | "contact";

const TRANSITION_MS = 550;

function sectionFromHash(): Section {
  const hash = window.location.hash.toLowerCase();
  return hash === "#about" ? "about" : hash === "#contact" ? "contact" : "work";
}

export default function Home() {
  const [section, setSection] = useState<Section>(sectionFromHash);
  const [activeProject, setActiveProject] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragWidth, setDragWidth] = useState(720);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(true);
  const pointerStart = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => setSection(sectionFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Caption fades out as the tracks start moving, then fades in once they settle.
  useEffect(() => {
    if (captionIndex === activeProject) return;
    setCaptionVisible(false);
    const timer = window.setTimeout(() => {
      setCaptionIndex(activeProject);
      setCaptionVisible(true);
    }, TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [activeProject, captionIndex]);

  // Stops at the first and last project (no looping).
  function moveProject(direction: number) {
    setActiveProject(current => Math.min(projects.length - 1, Math.max(0, current + direction)));
  }

  function goToWork() {
    if (section !== "work") window.location.hash = "home";
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    pointerStart.current = event.clientX;
    setDragOffset(0);
    setDragWidth(event.currentTarget.clientWidth || 720);
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    let delta = event.clientX - pointerStart.current;
    // Rubber-band resistance when dragging past the first or last project.
    const atStart = activeProject === 0 && delta > 0;
    const atEnd = activeProject === projects.length - 1 && delta < 0;
    if (atStart || atEnd) delta *= 0.25;
    setDragOffset(delta);
  }

  function finishDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    const width = event.currentTarget.clientWidth || 1;
    if (Math.abs(distance) > Math.min(80, width * 0.15)) {
      moveProject(distance < 0 ? 1 : -1);
      goToWork();
    }
    pointerStart.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  function handlePointerCancel() {
    pointerStart.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveProject(event.key === "ArrowRight" ? 1 : -1);
      goToWork();
    }
  }

    
  return (
    <div className="site-shell">
      <SiteHeader current={section === "work" ? "home" : section === "about" ? "about" : null} />

      <main className="main-content" id="main-content">
        {section === "work" ? (
          <section className="featured-work" aria-label="Selected work">
            <div
              className={`artwork-wrap${isDragging ? " is-dragging" : ""}`}
              role="group"
              tabIndex={0}
              aria-label="Project slideshow. Swipe or drag left and right to change projects."
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={handlePointerCancel}
              onKeyDown={handleKeyDown}
            >
              <div className="hero-track" style={{ transform: `translateX(calc(${-activeProject * 100}% + ${dragOffset}px))` }}>
                {projects.map((item, index) => (
                  <div
                    className="hero-slide"
                    key={item.image}
                    aria-hidden={index !== activeProject}
                    style={item.background ? { background: item.background } : undefined}
                  >
                    <img
                      src={asset(item.image)}
                      alt={item.alt}
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      style={item.fit === "contain" ? { objectFit: "contain" } : undefined}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className={`project-copy${captionVisible ? "" : " is-hidden"}`} aria-live="polite">
              <h1 className="sr-only">{projects[captionIndex].title}</h1>
              <p className="caption-label">Year</p>
              <p>{projects[captionIndex].year ?? "[Year]"}</p>
              <p className="caption-label">About</p>
              <p>{projects[captionIndex].about ?? "[About]"}</p>
              {projects[captionIndex].slug && (
                <a className="pj-view" href={`#project/${projects[captionIndex].slug}`}>View project →</a>
              )}
            </div>
          </section>
        ) : (
          <section className="text-page" aria-labelledby="page-heading">
            <div className="text-page-inner">
              <p className="eyebrow">Jasmine S.C. Chou</p>
              <h1 id="page-heading">{section === "about" ? "About" : "Contact"}</h1>
              {section === "about" ? (
                <div className="text-page-body">
                  <p>
                    Hi, I’m Jasmine. I’m a creative technologist who builds playful experiences where people learn,
                    wonder, and reflect. I love teaching myself all things techy and can get a bit nerdy about
                    storytelling and design in all their forms.
                  </p>
                  <p>
                    Before this, I spent years as a creative executive and producer in film and TV, helping bring
                    stories to the screen. I also have a bit of a background in law and business, which makes me curious
                    about both the creative possibilities and what it takes to make them happen, with care for the
                    people involved! You can find more about that chapter on{" "}
                    <a href="https://www.linkedin.com/in/jasmine-shengchieh-chou/" target="_blank" rel="noopener noreferrer">LinkedIn</a>{" "}
                    and{" "}
                    <a href="https://www.imdb.com/name/nm16490031/" target="_blank" rel="noopener noreferrer">IMDb</a>.
                  </p>
                  <p>
                    Now I’m pursuing my master’s at NYU’s Interactive Telecommunications Program (ITP), where I’m
                    learning to make stories that people don’t just watch, but play. Still telling stories, just giving
                    people a different way in.
                  </p>
                  <p>
                    In my free time, I love shooting film photography and Super 8. Apparently, I’m never too far from a
                    camera.
                  </p>
                </div>
              ) : (
                <p className="text-page-description">[Contact details and social links can be added here.]</p>
              )}
              <a className="back-to-work" href="#home"><ArrowLeft size={16} strokeWidth={1.3} /> Back to work</a>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="project-navigation" aria-label="Browse projects">
          <div
            className="title-track"
            style={{ transform: `translateX(calc(var(--tab-w) * -${activeProject + 0.5} + var(--tab-w) * ${dragOffset / dragWidth}))` }}
          >
            {projects.map((item, index) => (
              <button
                key={item.title}
                className={index === activeProject && section === "work" ? "project-tab active" : "project-tab"}
                aria-label={`View ${item.title.replace(/[\[\]]/g, "")}`}
                aria-pressed={index === activeProject && section === "work"}
                onClick={() => {
                  setActiveProject(index);
                  goToWork();
                }}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
