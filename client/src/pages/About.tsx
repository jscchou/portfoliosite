import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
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
      <SiteHeader current="about" />
      <main className="container about-page">
        <img
          className="about-photo"
          src={asset("/images/about/portrait.jpg")}
          alt="Jasmine smiling in the desert, holding up a Super 8 camera"
        />
        <section className="about">
          <h1>About</h1>
          <p>
            Hi, I’m Jasmine. I’m a creative technologist who builds playful experiences where people learn, wonder, and
            reflect. I love teaching myself all things techy and can get a bit nerdy about storytelling and design in all
            their forms.
          </p>
          <p>
            Before this, I spent years as a creative executive and producer in film and TV, helping bring stories to the
            screen. I also have a bit of a background in law and business, which makes me curious about both the creative
            possibilities and what it takes to make them happen, with care for the people involved! You can find more
            about that chapter on{" "}
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> and{" "}
            <a href={links.imdb} target="_blank" rel="noopener noreferrer">IMDb</a>.
          </p>
          <p>
            Now I’m pursuing my master’s at NYU’s Interactive Telecommunications Program (ITP), where I’m learning to make
            stories that people don’t just watch, but play. Still telling stories, just giving people a different way in.
          </p>
          <p>In my free time, I love shooting film photography and Super 8. Apparently, I’m never too far from a camera.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
