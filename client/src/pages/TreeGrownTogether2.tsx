import { useEffect, useRef } from "react";
import ProjectPage, { StageHero, TitleBand } from "@/components/ProjectPage";
import FeatureVideo from "@/components/FeatureVideo";
import { asset } from "@/lib/asset";

const img = (file: string) => asset(`/images/tree-grown-together-2/${file}`);

const PINS = [
  { dir: "up", left: "18%", top: "36%", name: "Slider potentiometer", text: "moves the sun" },
  { dir: "up", left: "65.5%", top: "43%", name: "IR receiver", text: "in the blue flower" },
  { dir: "down", left: "76.5%", top: "53%", name: "IR transmitter", text: "in the water sprayer" },
  { dir: "left", left: "54%", top: "83%", name: "Rotary potentiometer", text: "the knob sets the water level" },
];

const FLOW = [
  ["hand-drawing.jpg", "01 · Drawn by hand", "Colored-pencil drawing on lined notebook paper: a young Joshua tree in an orange desert, its roots in a pool of water underground, with clouds and a yellow sun"],
  ["pixel-day.png", "02 · Pixel art: day", "Pixel-art daytime desert: a young Joshua tree under a cream sky and orange sun, its roots reaching a pool of water underground"],
  ["pixel-night.png", "03 · Pixel art: night", "Pixel-art night desert: a grown Joshua tree under a starry indigo sky and full moon, its roots wrapped around a pool of water underground"],
  ["unity-scene.jpg", "04 · Rebuilt in Unity", "The Unity 2D editor with the Tree, Grown Together 2.0 title screen in the Scene view, the scene hierarchy on the left and the Roots sprite selected in the Inspector"],
];

const PAIRS = [
  { label: "01 · Slope it toward the player",
    a: ["blender-platform.jpg", "Blender render of the controller platform and its box, showing how the sloped platform slots into the panels"],
    b: ["sloped-platform.jpg", "Three-quarter view of the cabinet showing the controller platform angled toward the player in front of the screen"] },
  { label: "02 · Holes for the cables",
    a: ["blender-cable-holes.jpg", "Blender render of the full cabinet, with the cable slot and holes cut into the controller platform"],
    b: ["cable-holes.jpg", "Inside the open back: cables running down from the platform to the breadboard"] },
  { label: "03 · A slot for the monitor",
    a: ["blender-monitor.jpg", "Blender render of the inner panels and pillars under the monitor compartment"],
    b: ["monitor-compartment.jpg", "Angled back view with the panel removed: the portable monitor seated in its compartment above a slotted wooden support, wiring below"] },
  { label: "04 · A sliding back panel",
    a: ["blender-back-panel.jpg", "Blender render of the cabinet from the back, showing the first iteration of the back panel"],
    b: ["back-panel.jpg", "The closed sliding back panel with a half-moon opening at the bottom for the cables"] },
  { label: "05 · Ready for laser cutting", bPill: "Illustrator",
    a: ["blender-joints.jpg", "Close-up Blender render of the interlocking finger joints at the cabinet corner"],
    b: ["lasercut-layout.png", "Overview of the Illustrator file: every cabinet panel laid out as red cut lines and labeled, including the back panels, base, sides, bezel, top, deck, screen rails and shelf posts"] },
];

/* A short demo clip that loops silently. */
function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = ref.current; if (v) { v.muted = true; v.play().catch(() => {}); } }, []);
  return <video ref={ref} className="t2-media" src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline preload="metadata" />;
}

export default function TreeGrownTogether2() {
  return (
    <ProjectPage title="Tree, Grown Together 2.0" more={["tree-grown-together", "mapo-tofu-maybe", "flying-kiwi"]}>
      <StageHero
        src={img("hero.jpg")}
        alt="A player using the sun flower and rope water sprayer on the Tree, Grown Together 2.0 arcade cabinet"
      />
      <TitleBand
        title="Tree, Grown Together 2.0"
        lede="A narrative game where two players collaborate to nurture a Joshua tree, exploring ideas of growth, collaboration, resilience, and survival."
        meta={[
          { label: "My role", value: <>Concept, Game Design, Physical Computing, Fabrication <br />(Solo project)</> },
          { label: "Tools", value: "Unity, C#, Unity MCP, Claude, ChatGPT, Arduino, Blender, Laser Cutting" },
          { label: "Year", value: "2026" },
        ]}
      />
      <FeatureVideo src={img("intro-video.mp4")} label="Tree, Grown Together 2.0 project introduction video" />

      <section className="wrap statement-sec" aria-label="About the project">
        <p className="hd statement">One plays the sun, one plays the rain. Together they grow a Joshua tree.</p>
      </section>

      <section className="gray-band is-spaced">
        <div className="wrap">
          <h2 className="sec-h2">How to play</h2>
          <div className="t2-two">
            <figure className="t2-fig">
              <LoopVideo
                src={img("demo-watering.mp4")}
                poster={img("demo-watering-poster.jpg")}
                label="Demo: a player aims the rope water sprayer at the blue flower and turns the knob to change the water level"
              />
              <p className="t2-lbl">01 · Spray water at the blue flower</p>
            </figure>
            <figure className="t2-fig">
              <LoopVideo
                src={img("demo-sliding.mp4")}
                poster={img("demo-sliding-poster.jpg")}
                label="Demo: a player slides the yellow flower along its track to move the sun across the sky"
              />
              <p className="t2-lbl">02 · Slide the yellow flower to move the sun</p>
            </figure>
          </div>
          <figure className="t2-fig t2-anno">
            <img
              src={img("controller-closeup.jpg")}
              alt="Close-up of the controller: a yellow felt flower on a slider track, a blue felt flower around an IR receiver, green felt plants, the rope-wrapped sprayer and a green knob on the front of the box"
              loading="lazy"
            />
            {PINS.map(pin => (
              <span key={pin.name} className={`pin pin-${pin.dir}`} style={{ left: pin.left, top: pin.top }}>
                <span className="pin-dot" aria-hidden="true" />
                <span className="pin-lbl"><strong>{pin.name}</strong> {pin.text}</span>
              </span>
            ))}
            <figcaption className="sr-only">
              Sensors: slider potentiometer under the yellow flower moves the sun; IR receiver in the blue flower; IR
              transmitter in the water sprayer; rotary potentiometer knob sets the water level.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="plain-sec">
        <div className="wrap">
          <h2 className="sec-h2">From paper to pixels</h2>
          <ol className="t2-flow">
            {FLOW.map(([file, label, alt]) => (
              <li key={file}>
                <img className="t2-media is-43" src={img(file)} alt={alt} loading="lazy" />
                <p className="t2-lbl">{label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="plain-sec">
        <div className="wrap">
          <h2 className="sec-h2">From 1.0 to 2.0</h2>
          <div className="t2-evo">
            <figure className="t2-fig">
              <img className="t2-media is-43" src={img("version-1.jpg")} alt="Version 1.0: a tablet running the p5.js game behind the felt flower bed on a laser-cut wooden box, with the rope sprayer in front" loading="lazy" />
              <p className="t2-lbl">1.0 · ITP 2025 Winter Show</p>
            </figure>
            <span className="t2-arrow" aria-hidden="true">→</span>
            <figure className="t2-fig">
              <img className="t2-media is-43" src={img("version-2.jpg")} alt="Version 2.0: the wooden arcade cabinet with the game title on screen above the felt flower bed and rope sprayer" loading="lazy" />
              <p className="t2-lbl">2.0 · A window-box arcade cabinet</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="gray-band is-spaced">
        <div className="wrap">
          <h2 className="sec-h2">Modeled first, then built</h2>
          <ol className="t2-pairs">
            {PAIRS.map(pair => (
              <li key={pair.label} className="t2-pair">
                <div>
                  <img className="t2-media is-43" src={img(pair.a[0])} alt={pair.a[1]} loading="lazy" />
                  <span className="t2-pill">Blender</span>
                </div>
                <div>
                  <img className="t2-media is-43" src={img(pair.b[0])} alt={pair.b[1]} loading="lazy" />
                  <span className="t2-pill">{pair.bPill ?? "Built"}</span>
                </div>
                <p className="t2-lbl">{pair.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ProjectPage>
  );
}
