import { useEffect } from "react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { links } from "@/data/links";
import { asset } from "@/lib/asset";

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "About — Jasmine S.C. Chou";
  }, []);

  return (
    <div className="page">
      <SiteNav current="about" />
      <main className="wide about-main">
        <img
          className="about-avatar"
          src={asset("/images/about/portrait.jpg")}
          alt="Jasmine smiling in the desert, holding up a Super 8 camera"
        />
        <section className="about-text">
          <h1>About</h1>
          <p className="about-lead">
            Hi, I’m Jasmine. I make small, playful experiences where people learn something, wonder about something, or
            stop and think for a minute. Lately that means wiring up Arduinos, writing code, and breaking plenty of things
            on the way to making them work.
          </p>
          <div className="about-body">
            <p>
              Before this, I spent years as a creative executive and producer in film and TV, helping stories get made,
              from a feature that played in theaters to series on Netflix and HBO Max. I also have some background in law
              and business, so I tend to think about two things at once: what’s creatively possible, and what it really
              takes to get it made while taking care of the people making it. The longer version of that chapter lives
              on{" "}
              <a className="body-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> and{" "}
              <a className="body-link" href={links.imdb} target="_blank" rel="noopener noreferrer">IMDb</a>.
            </p>
            <p>
              Now I’m at NYU’s Interactive Telecommunications Program (ITP), learning to make stories you can play. It’s
              still storytelling, the thing I’ve always loved. People just get a different way in.
            </p>
            <p>In my free time, I’m usually out with a film camera or a Super 8.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
