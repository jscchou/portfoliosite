import { useEffect, useRef, useState } from "react";
import ProjectPage, { StageHero, TitleBand } from "@/components/ProjectPage";
import FeatureVideo from "@/components/FeatureVideo";
import { asset } from "@/lib/asset";

const STEPS = [
  { label: "Wave to start", alt: "A hand waves at the start screen to begin" },
  { label: "Pick ingredients", alt: "Dragging ingredients into the prep basket" },
  { label: "Choose cookware", alt: "Dragging a pan onto the stovetop" },
  { label: "Cook in your order", alt: "Adding ingredients to the pan while the recipe is written out", desc: "As you cook, the station writes each choice into a blank recipe." },
  { label: "Let it cook", alt: "The dish cooking", desc: "Now, wait for the magic." },
  { label: "Your Mapo Tofu", alt: "The finished Mapo Tofu appears, with its recipe", desc: "Your ingredients and choices go to Google’s Nano Banana AI, which serves back a Mapo Tofu that’s yours alone." },
  { label: "Name it and share", alt: "Naming the dish and adding it to the collection" },
  { label: "Join the collection", alt: "The Mapo Tofu collection, where every dish is kept" },
].map((step, i) => ({ ...step, src: asset(`/images/mapo-tofu-maybe/steps/step-${i + 1}.mp4`) }));

/* The clips play through in order (each once, then the next); the list shows where you are, and tapping a step jumps to it. */
function StepPlayer() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const step = STEPS[current];

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    setProgress(0);
    v.play().catch(() => {});
  }, [current]);

  return (
    <div className="cb">
      <div className="cb-col">
        <div className="cb-media">
          <video
            ref={video}
            className="cb-video"
            src={step.src}
            aria-label={step.alt}
            muted
            playsInline
            autoPlay
            preload="auto"
            onTimeUpdate={e => { const v = e.currentTarget; if (v.duration) setProgress(v.currentTime / v.duration); }}
            onEnded={() => setCurrent((current + 1) % STEPS.length)}
          />
          <p className="cb-cap" aria-hidden="true">{String(current + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}</p>
        </div>
        <p className="cb-desc" aria-live="polite">{step.desc ?? ""}</p>
      </div>
      <ol className="cb-list" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              className={i === current ? "cb-btn is-on" : "cb-btn"}
              aria-current={i === current ? "step" : undefined}
              onClick={() => { if (i === current && video.current) { video.current.currentTime = 0; video.current.play().catch(() => {}); } else setCurrent(i); }}
            >
              <span className="cb-n">Step {i + 1}</span>
              <span className="cb-l">{s.label}</span>
              <span className="cb-bar" aria-hidden="true">
                <span className="cb-fill" style={{ width: i === current ? `${progress * 100}%` : "0%" }} />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function MapoTofu() {
  return (
    <ProjectPage title="Mapo Tofu, Maybe" more={["dig-a-verse", "tree-grown-together-2", "flying-kiwi"]}>
      <StageHero
        src={asset("/images/home/mapo-tofu-maybe.jpg")}
        alt="A visitor using hand gestures to drag ingredients on a large Mapo Tofu, Maybe screen"
        position="center 42%"
      />
      <TitleBand
        title="Mapo Tofu, Maybe"
        lede="An interactive kitchen where everyone helps shape the heritage of a dish."
        meta={[
          { label: "Role", value: "Concept, interaction design, programming" },
          { label: "Partner", value: "Althea Xiu (visual design)" },
          { label: "Tools", value: "Webcam hand tracking, Claude Code, Gemini Nano Banana Pro API" },
          { label: "Year", value: "2026" },
        ]}
      />
      <FeatureVideo
        src={asset("/images/mapo-tofu-maybe/visitors-cooking.mp4")}
        label="Visitors using hand gestures to cook their own Mapo Tofu on the projected screen"
      />

      <section className="wrap idea" aria-label="The idea">
        <p className="hd statement">There’s no right recipe. Every visitor cooks their own.</p>
        <p className="idea-note">Based on the food heritage research of NYU professor Fabio Parasecoli.</p>
      </section>

      <section className="gray-band" aria-labelledby="play-title">
        <div className="wrap">
          <h2 id="play-title" className="sec-h2">How it plays</h2>
          <StepPlayer />
        </div>
      </section>
    </ProjectPage>
  );
}
