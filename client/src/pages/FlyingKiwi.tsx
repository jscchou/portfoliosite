import { useEffect, useRef, useState } from "react";
import ProjectPage, { StageHero, TitleBand } from "@/components/ProjectPage";
import FeatureVideo from "@/components/FeatureVideo";
import { asset } from "@/lib/asset";

const deck = (file: string) => asset(`/images/flying-kiwi/deck/${file}`);

const MILESTONES = [
  { date: "10/22", title: "Kickoff", img: deck("06-storyboard.jpg"), alt: "Storyboard of the full flight: start, flap, glide, collect, finish", line: "Storyboard the whole flight" },
  { date: "10/23", title: "Reference & prototype", img: deck("05-moodboard.jpg"), alt: "Moodboard of low-poly islands, bright color and warm light", line: "Set the look, test a first playable" },
  { date: "10/27", title: "Assets & building", img: deck("08-world.jpg"), alt: "Screenshots of the built world: islands, kiwi fruit and eels", line: "Art delivered, world built" },
  { date: "10/28 – 11/04", title: "Multisensory", img: deck("12-floor-plan.jpg"), alt: "Floor plan of the VR play area with the fan setup", line: "Fan, sound and polish" },
];

const SLIDES = [
  ["01-cover.jpg", "Cover: Flying Kiwi 2"],
  ["02-team.jpg", "Team: art director Michael Nadav, technical art director Bolong Xi, producer Jasmine Chou"],
  ["03-overview.jpg", "Overview: cozy multisensory 3D platformer, single player, five minutes"],
  ["04-synopsis.jpg", "Synopsis: a small kiwi discovers it can fly"],
  ["05-moodboard.jpg", "Moodboard: color, lighting and environment references"],
  ["06-storyboard.jpg", "Storyboard of the full flight"],
  ["07-how-to-fly.jpg", "How to fly: fly, glide, land"],
  ["08-world.jpg", "The world: screenshots of the islands"],
  ["09-demo.jpg", "Demo"],
  ["10-timeline.jpg", "Timeline: kickoff, reference and prototype, assets and building, multisensory"],
  ["11-audience.jpg", "Target audience: players of all ages"],
  ["12-floor-plan.jpg", "Floor plan of the VR play area"],
  ["13-looking-for.jpg", "What we are looking for: venues, funding and collaborators"],
].map(([file, alt]) => ({ src: deck(file), alt }));

const SHOTS = [
  ["screenshot-1.jpg", "The kiwi glides toward a floating island while an eel leaps from the sea, kiwi fruit floating nearby"],
  ["screenshot-2.jpg", "The kiwi flaps its leaf wings over the sea as an eel jumps beside a grassy island"],
  ["screenshot-3.jpg", "The kiwi lands smiling on a grassy island with all nine golden feathers collected, kiwi fruit rising into the sky"],
  ["screenshot-4.jpg", "A laughing kiwi flies over islands scattered with kiwi fruit"],
  ["screenshot-5.jpg", "The kiwi watches from an island as kiwi fruit and golden feathers burst into the sky"],
  ["screenshot-6.jpg", "The kiwi flaps happily above the islands with one heart left"],
];

/* Pitch slideshow: arrows, thumbnails and arrow keys move through the deck. It advances on its own every
   4 seconds until someone uses it (and not at all for readers who prefer reduced motion). */
function PitchSlides() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const thumbs = useRef<HTMLOListElement>(null);
  const n = SLIDES.length;

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % n), 4000);
    return () => clearInterval(timer);
  }, [auto, n]);

  useEffect(() => {
    const bar = thumbs.current;
    const item = bar?.children[current] as HTMLElement | undefined;
    if (bar && item) bar.scrollTo({ left: item.offsetLeft - bar.clientWidth / 2 + item.clientWidth / 2, behavior: "smooth" });
  }, [current]);

  const go = (i: number) => { setAuto(false); setCurrent((i + n) % n); };

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Flying Kiwi pitch deck"
      onKeyDown={e => { if (e.key === "ArrowRight") go(current + 1); if (e.key === "ArrowLeft") go(current - 1); }}
    >
      <div className="ps-stage">
        <img src={SLIDES[current].src} alt={SLIDES[current].alt} />
        <button type="button" className="ps-arrow ps-prev" aria-label="Previous slide" onClick={() => go(current - 1)}>←</button>
        <button type="button" className="ps-arrow ps-next" aria-label="Next slide" onClick={() => go(current + 1)}>→</button>
        <p className="ps-count" aria-live="polite">{String(current + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
      </div>
      <ol className="ps-thumbs" aria-label="All slides" ref={thumbs}>
        {SLIDES.map((s, i) => (
          <li key={s.src}>
            <button type="button" className={i === current ? "ps-thumb is-on" : "ps-thumb"} aria-label={`Slide ${i + 1}`} aria-current={i === current} onClick={() => go(i)}>
              <img src={s.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function FlyingKiwi() {
  return (
    <ProjectPage title="Flying Kiwi" more={["tree-grown-together-2", "mapo-tofu-maybe", "dig-a-verse"]}>
      <StageHero
        src={asset("/images/flying-kiwi/screenshot-4.jpg")}
        alt="A laughing kiwi flies over islands scattered with kiwi fruit"
        position="center 40%"
      />
      <TitleBand
        title="Flying Kiwi"
        lede="A serene VR game where players become a kiwi bird who can fly."
        meta={[
          { label: "My role", value: <>Producer<br />Sound Design<br />Multisensory Design</> },
          { label: "Team", value: <>Michael Nadav - Art Director<br />Bolong Xi - Technical Art Director</> },
          { label: "Tools", value: "Maya, Unreal Engine 5.8, Codex MCP, Fans, XR Headset" },
          { label: "Year", value: "2026" },
        ]}
      />
      <FeatureVideo
        src={asset("/images/flying-kiwi/playthrough-hd.mp4")}
        label="Flying Kiwi playthrough: the kiwi flies between floating islands, collects kiwi fruit and golden feathers, and dodges eels leaping from the sea"
        tag="01 · The game"
      />
      <FeatureVideo
        src={asset("/images/flying-kiwi/playtest.mp4")}
        label="Players testing Flying Kiwi in a VR headset"
        tag="02 · The players"
        lazy
        className="is-second"
      />

      <section className="gray-band is-spaced" aria-labelledby="tl-title">
        <div className="wrap">
          <h2 id="tl-title" className="sec-h2" style={{ marginBottom: 14 }}>Two weeks, four milestones</h2>
          <p className="kv-intro">I produced Flying Kiwi: the scope, the schedule, the sound and the fan, the pitch and the playtests.</p>
          <ol className="kv-tl">
            {MILESTONES.map(m => (
              <li key={m.date} className="kv-node">
                <span className="kv-dot" aria-hidden="true" />
                <p className="kv-date">{m.date}</p>
                <h3 className="kv-title">{m.title}</h3>
                <img src={m.img} alt={m.alt} loading="lazy" />
                <p className="kv-line">{m.line}</p>
              </li>
            ))}
          </ol>
          <div className="kv-stats">
            <div className="kv-stat"><p className="kv-num">~20 <span>playtests</span></p></div>
            <div className="kv-stat"><p className="kv-num">~10 <span>players</span></p></div>
            <div className="kv-stat"><p className="kv-num">1 <span>fan that blows when you glide</span></p></div>
          </div>
        </div>
      </section>

      <section className="wrap pitch" aria-labelledby="pitch-title">
        <div className="pitch-head">
          <h2 id="pitch-title" className="sec-h2">The pitch</h2>
          <a className="kv-btn" href={asset("/files/flying-kiwi-pitch-deck.pdf")} target="_blank" rel="noopener noreferrer">View the full pitch deck (PDF) ↗</a>
        </div>
        <PitchSlides />
      </section>

      <section className="shots" aria-labelledby="shots-title">
        <h2 id="shots-title" className="wrap sec-h2" style={{ marginBottom: 28 }}>In the game</h2>
        <ul className="kv-shots" tabIndex={0} aria-label="Screenshots, scroll sideways">
          {SHOTS.map(([file, alt]) => (
            <li key={file} className="kv-shot">
              <img src={asset(`/images/flying-kiwi/${file}`)} alt={alt} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>
    </ProjectPage>
  );
}
