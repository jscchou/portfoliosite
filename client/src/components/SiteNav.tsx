/* Sticky top nav: wordmark on the left, Work and About on the right. */
export default function SiteNav({ current }: { current: "work" | "about" }) {
  return (
    <header className="site-nav">
      <div className="wide">
        <a className="wordmark" href="#work">Jasmine S.C. Chou</a>
        <nav aria-label="Main">
          <a className="nav-l" href="#work" aria-current={current === "work" ? "page" : undefined}>Work</a>
          <a className="nav-l" href="#about" aria-current={current === "about" ? "page" : undefined}>About</a>
        </nav>
      </div>
    </header>
  );
}
