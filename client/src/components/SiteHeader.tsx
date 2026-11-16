type Props = {
  /* "large" is the bigger wordmark and nav used on project pages; "small" is used on Work and About. */
  size?: "small" | "large";
  current?: "work" | "about";
};

export default function SiteHeader({ size = "small", current = "work" }: Props) {
  return (
    <header className={`site-header is-${size}`}>
      <div className="container">
        <div className="header-row">
          <a className="wordmark" href="#work">Jasmine S.C. Chou</a>
          <nav className="site-nav" aria-label="Main">
            <a href="#work" aria-current={current === "work" ? "page" : undefined}>Work</a>
            <a href="#about" aria-current={current === "about" ? "page" : undefined}>About</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
