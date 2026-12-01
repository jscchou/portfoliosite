import { useEffect, useState } from "react";
import { links } from "@/data/links";

/* True once the reader is close to the bottom of the page. */
function useNearBottom(distance = 160) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setNear(max > 0 && window.scrollY >= max - distance);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [distance]);
  return near;
}

/* Black, one-row footer: copyright on the left, links on the right. A small "Back to top" button
   floats at the bottom centre of the screen once the reader reaches the end of the page. */
export default function SiteFooter() {
  const nearBottom = useNearBottom();
  return (
    <footer className="site-footer">
      <div className="container footer-simple">
        <p className="footer-copy">© 2026 Jasmine S.C. Chou</p>
        <nav className="footer-links" aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={links.imdb} target="_blank" rel="noopener noreferrer">IMDb</a>
          <a href={links.email}>Email</a>
        </nav>
      </div>
      <button
        type="button"
        className={nearBottom ? "to-top" : "to-top is-hidden"}
        aria-hidden={!nearBottom}
        tabIndex={nearBottom ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 16V4" />
          <path d="M5 9l5-5 5 5" />
        </svg>
        Back to top
      </button>
    </footer>
  );
}
