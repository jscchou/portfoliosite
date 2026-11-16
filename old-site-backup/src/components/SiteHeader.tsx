import { Linkedin, Mail } from "lucide-react";
import SiteNav, { type NavPage } from "./SiteNav";

function ImdbIcon() {
  return (
    <svg width="20" height="12" viewBox="0 0 26 14" fill="none" aria-hidden="true">
      <rect x="0.6" y="0.6" width="24.8" height="12.8" rx="2" stroke="currentColor" strokeWidth="1.1" />
      <text x="13" y="10" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="currentColor" fontFamily="Inter, Arial, sans-serif" letterSpacing="-0.2">IMDb</text>
    </svg>
  );
}

/* The top row (name + nav) stays pinned while scrolling. Tagline and icons sit below it and scroll away. */
export default function SiteHeader({ current }: { current: NavPage }) {
  return (
    <header className="site-header">
      <div className="top-bar">
        <a className="wordmark" href="#home" aria-label="Jasmine S.C. Chou, back to home">
          Jasmine S.C. Chou
        </a>
        <SiteNav current={current} />
      </div>
      <div className="brand-sub">
        <p className="tagline">creative technologist &amp; producer</p>
        <div className="social-links" aria-label="Contact and social links">
          <a href="#contact" aria-label="Email details"><Mail size={12} strokeWidth={1.25} /></a>
          <a href="https://www.linkedin.com/in/jasmine-shengchieh-chou/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={12} strokeWidth={1.25} /></a>
          <a href="https://www.imdb.com/name/nm16490031/" target="_blank" rel="noopener noreferrer" aria-label="IMDb profile"><ImdbIcon /></a>
        </div>
      </div>
    </header>
  );
}
