import { links } from "@/data/links";

/* Black, one-row footer: copyright on the left, links on the right. */
export default function SiteFooter() {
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
    </footer>
  );
}
