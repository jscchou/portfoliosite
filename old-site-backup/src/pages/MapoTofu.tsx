import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Media from "@/components/Media";

const steps = [
  { title: "Game start", text: "Wave a hand to begin.", label: "Step 1 screen: game start" },
  { title: "Pick the ingredients", text: "Shop whatever you like. You get to decide what to cook and what not.", label: "Step 2 screen: ingredient shop" },
  { title: "Choose a cookware", text: "Pick the pot or pan the dish is made in.", label: "Step 3 screen: cookware choice" },
  { title: "Turn on the fire", text: "Put the ingredients in, in the order you like. A window on the right transcribes your steps into a recipe.", label: "Step 4 screen: cooking with recipe window" },
  { title: "Let it cook", text: "Ready? Let it cook for a bit.", label: "Step 5 screen: cooking" },
  { title: "Your own Mapo Tofu", text: "The system generates a dish from your choices.", label: "Step 6 screen: generated dish" },
  { title: "Share your recipe", text: "Choose to showcase the result, and the process behind it, with others.", label: "Step 7 screen: share" },
  { title: "The Great Wall of Mapo Tofu", text: "Everyone's Mapo Tofu is preserved on the wall.", label: "Step 8 screen: Great Wall of Mapo Tofu" },
];

const conceptualSlides = 8;

export default function MapoTofu() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="brand">
          <a className="wordmark" href="#work" aria-label="Jasmine S.C. Chou, return to work">
            Jasmine S.C. Chou
          </a>
          <p className="tagline">creative technologist &amp; producer</p>
        </div>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="pj-page">
        <a className="back-to-work pj-back" href="#work"><ArrowLeft size={16} strokeWidth={1.3} /> Back to work</a>

        <section className="pj-top">
          <h1 className="pj-title">Mapo Tofu, Maybe</h1>
          <p className="pj-lede">
            An interactive exhibition where visitors cook their own Mapo Tofu with their hands, and add it to a shared
            wall of recipes.
          </p>
        </section>

        <section className="pj-hero">
          <Media label="People interacting with Mapo Tofu, Maybe at the ITP 2026 Spring Show" ratio="16 / 9" />
          <p className="pj-caption">People interacting with Mapo Tofu, Maybe at the ITP 2026 Spring Show</p>
        </section>

        <div className="pj-column">
          <p className="pj-facts">
            <span><b>Role</b> Concept, Interaction Design, Programming with Claude Code</span>
            <span><b>Partner</b> Althea Xiu (all visual design)</span>
            <span><b>Tools</b> Webcam hand tracking, Claude AI, Gemini Nano Banana Pro</span>
            <span><b>Medium</b> Interactive Exhibition Design, Information Design</span>
            <span><b>Year</b> 2026</span>
          </p>

          <section className="pj-section">
            <h2>Overview</h2>
            <p>
              <em>Mapo Tofu, Maybe</em> is an interactive exhibition that brings to life the food and cultural heritage
              research of scholar and NYU professor Fabio Parasecoli.
            </p>
            <p>
              Food is something we easily overlook. It sustains daily life and often brings joy in the making. It is also
              one of the most evolving and lively mediums that records human culture and civilization.
            </p>
            <p>
              Using Mapo Tofu, a traditional Sichuan dish with countless variations across Asian countries and cultures,
              the exhibition embodies a key idea from Parasecoli’s research: food culture is always evolving, and food
              heritage is shaped through a process of co-creation. So maybe there isn’t an “orthodox” recipe for a dish.
              Reimagined as a participatory museum, <em>Mapo Tofu, Maybe</em> invites visitors to craft their own version
              of Mapo Tofu and share their recipes and creations with others. The goal is to embody a simple idea:
              tradition isn’t a set of rules; it’s a conversation over time.
            </p>
          </section>

          <section className="pj-section">
            <h2>Key decisions</h2>

            <div className="pj-decision">
              <h3><span>01</span> What does it do technically?</h3>
              <p>
                The project is shown as a projected interface with webcam-based hand tracking. Designed by human hands and
                built with Claude Code, it runs as a web-based experience. The system also connects to the Gemini Nano
                Banana API, which generates a unique Mapo Tofu for each participant based on their choice of ingredients.
              </p>
            </div>

            <div className="pj-decision">
              <h3><span>02</span> How do people interact with it?</h3>
              <p>
                Participants make their own Mapo Tofu through a projected interface mapped to the webcam’s detection area.
                Using only their hands, they interact directly with a virtual kitchen. Once their choices are made, the
                system generates a unique dish from their selections. They can then showcase the dish, along with the
                process behind it, on a shared “Great Wall of Mapo Tofu”, where other visitors can explore and get inspired
                by others’ recipes.
              </p>
            </div>
          </section>
        </div>

        <section className="pj-wide-section">
          <div className="pj-column">
            <h2 className="pj-h2">User flow at a glance</h2>
          </div>
          <ol className="pj-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Media label={step.label} />
                <h3><span>{String(index + 1).padStart(2, "0")}</span> {step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pj-hero">
          <Media label="People interacting with Mapo Tofu, Maybe at the ITP 2026 Spring Show" ratio="16 / 9" />
          <p className="pj-caption">People interacting with Mapo Tofu, Maybe at the ITP 2026 Spring Show</p>
        </section>

        <div className="pj-column">
          <section className="pj-section">
            <h2>Outcome</h2>
            <p>
              This project was the final deliverable of Playful Communication of Serious Research, taught by Brett
              Peterson in NYU’s Interactive Telecommunications Program. The class pairs students with an NYU researcher to
              design an interactive exhibition based on their work. Production was the last stage. Before it came a lot of
              ideating, researching, meeting with the researcher, and aligning on the core idea of their research. The
              whole process mirrors how a museum brings an interactive exhibition to life. Below are the Conceptual Package
              and Schematic Package we built for the project.
            </p>
          </section>
        </div>

        <section className="pj-wide-section">
          <div className="pj-column">
            <h2 className="pj-h2">The Conceptual Package</h2>
          </div>
          <div className="pj-slides">
            {Array.from({ length: conceptualSlides }, (_, index) => (
              <Media key={index} label={`Conceptual Package, slide ${index + 1}`} ratio="16 / 9" />
            ))}
          </div>
        </section>

        <div className="pj-column">
          <footer className="pj-footer">
            <span>©2026 Jasmine S.C. Chou</span>
            <a href="#work">Back to work</a>
          </footer>
        </div>
      </main>
    </div>
  );
}
