import { links } from "@/data/links";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="wordmark" href="#work">Jasmine S.C. Chou</a>
            <p>Creative technologist and producer</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <div className="footer-col">
              <p className="eyebrow">Site</p>
              <a href="#work">Work</a>
              <a href="#about">About</a>
            </div>
            <div className="footer-col">
              <p className="eyebrow">Elsewhere</p>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={links.imdb} target="_blank" rel="noopener noreferrer">IMDb ↗</a>
              <a href={links.email}>Email</a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Jasmine S.C. Chou</p>
          {/* A button, not a "#top" link: the page address (#work, #about…) is what picks the page. */}
          <button type="button" onClick={() => window.scrollTo({ top: 0 })}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
