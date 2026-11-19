import type { CSSProperties } from "react";
import ProjectLayout, { Figure, ProcessDivider, Section, Step, Steps } from "@/components/ProjectLayout";
import { asset } from "@/lib/asset";

const img = (file: string) => `/images/tree-grown-together-2/${file}`;

/* Crops from the design. object-view-box zooms in where the browser supports it (Chrome); elsewhere object-position is used. */
const crop = (position: string, viewBox?: string) => ({ objectPosition: position, objectViewBox: viewBox }) as CSSProperties;

export default function TreeGrownTogether2() {
  return (
    <ProjectLayout
      title="Tree, Grown Together 2.0"
      lede="A two-player narrative game where players become the sun and the rain to nurture a Joshua tree, exploring ideas of growth, collaboration, resilience, and survival."
      hero={
        <Figure
          hero
          src={img("hero.jpg")}
          ratio="3 / 2"
          alt="A player shines the sun flower and holds the rope water sprayer while the pixel-art desert game runs on the arcade cabinet screen"
          caption="Tree, Grown Together 2.0 in its window-box arcade cabinet."
        />
      }
      facts={[
        ["My role", <>Concept, Game Design, Physical Computing, Fabrication <br />(Solo project)</>],
        ["Tools", "Unity, C#, Unity MCP, Claude, ChatGPT, Arduino, Blender, Laser Cutting"],
        ["Year", "2026"],
      ]}
      sections={[
        { id: "overview", label: "Overview" },
        { id: "project-video", label: "Project video" },
        { id: "controller-design", label: "Controller design" },
        { id: "key-decisions", label: "Key decisions" },
      ]}
    >
      <Section id="overview" title="Overview">
        <p>
          Tree, Grown Together 2.0 is a two-player narrative game. One player controls the sun and the other controls the
          rain. Together they will bring a Joshua Tree from a seed to a grown tree.
        </p>
      </Section>

      <Section id="project-video" title="Project introduction video">
        <Figure video={img("intro-video.mp4")} withSound ratio="16 / 9" alt="Tree, Grown Together 2.0 project introduction video" />
      </Section>

      <ProcessDivider />

      <Section id="controller-design" title="Controller design">
        <Steps>
          <Step
            title="01  How to water"
            media={<Figure video={img("how-to-water.mp4")} loop ratio="16 / 9" alt="Demo: a player aims the rope water sprayer at the blue flower and turns the knob to change the water level" />}
          >
            Aim the water sprayer at the blue flower. Turn the knob on the box to change how much water comes out.
          </Step>
          <Step
            flipped
            title="02  How to move the sun"
            media={<Figure video={img("move-the-sun.mp4")} loop ratio="16 / 9" alt="Demo: a player slides the yellow flower along its track to move the sun across the sky" />}
          >
            Slide the yellow flower along its track to move the sun across the sky.
          </Step>
        </Steps>
        <p>
          Every control is disguised as part of the flower bed, so players read the controller as a garden rather than a
          set of electronics.
        </p>
        <Figure
          src={img("controller-closeup.jpg")}
          ratio="3 / 2"
          alt="Close-up of the controller: a yellow felt flower on a slider track, a blue felt flower around an IR receiver, green felt plants, the rope-wrapped sprayer and a green knob on the front of the box"
          caption="The controller up close."
        />
        <h3>Sensors I used</h3>
        <ul>
          <li><strong>Yellow flower:</strong> slider potentiometer</li>
          <li><strong>Blue flower:</strong> IR receiver</li>
          <li><strong>Water sprayer:</strong> IR transmitter</li>
          <li><strong>Knob on the box:</strong> rotary potentiometer</li>
        </ul>
      </Section>

      <Section id="key-decisions" title="Key decisions">
        <h3>01  Make a Joshua tree the protagonist</h3>
        <p>
          I’ve always been fascinated by the desert, it is such a contradictory landscape! It is so delicate that a single
          imbalance can destroy its ecosystem, yet so resilient at the same time.
        </p>
        <p>
          I got to know the Joshua tree, a cute and wonderfully weird tree, while working on a feature film crew in Los
          Angeles. The science behind it, and the way it came to occupy its land, inspired me so much that I decided if I
          want to tell a story about growth and resilience, it is the best subject.
        </p>

        <h3>02  Package the whole game in a window-box arcade cabinet</h3>
        <p>
          In 1.0, the controller and the screen were separate pieces on a table. For 2.0, I built an arcade cabinet shaped
          like a window box to make the entire experience more cohesive.
        </p>
        <div className="evo">
          <div style={{ flex: "1 1 0", minWidth: 0 }}>
            <Figure
              src={img("version-1.jpg")}
              ratio="4 / 5"
              alt="Version 1.0: a tablet running the p5.js game behind the felt flower bed on a laser-cut wooden box, with the rope sprayer in front"
              caption="Version 1.0 at the ITP 2025 Winter Show."
            />
          </div>
          <div className="evo-arrow" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#111110" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10h12" />
              <path d="M11 5l5 5-5 5" />
            </svg>
          </div>
          <div style={{ flex: "2 1 0", minWidth: 0 }}>
            <Figure
              src={img("version-2.jpg")}
              alt="Version 2.0: the wooden arcade cabinet with the game title on screen above the felt flower bed and rope sprayer"
              caption="Version 2.0, in the window-box arcade cabinet."
            />
          </div>
        </div>

        <h3>03  Draw it by hand, then rebuild it in Unity with AI</h3>
        <Steps>
          <Step
            title="01  Drawn and colored on paper"
            media={<Figure src={img("hand-drawing.jpg")} alt="Colored-pencil drawing on lined notebook paper: a young Joshua tree in an orange desert, its roots in a pool of water underground, with clouds and a yellow sun" mediaStyle={crop("82.4311% 34.2616%", "inset(3.6962% 1.8866% 7.092% 8.8516%)")} />}
          >
            I drew and colored every element by hand on paper.
          </Step>
          <Step
            flipped
            title="02  Turned into pixel art"
            media={
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16 }}>
                <Figure small src={img("pixel-day.png")} alt="Pixel-art daytime desert: a young Joshua tree under a cream sky and orange sun, its roots reaching a pool of water underground" caption="Day" />
                <Figure small src={img("pixel-night.png")} alt="Pixel-art night desert: a grown Joshua tree under a starry indigo sky and full moon, its roots wrapped around a pool of water underground" caption="Night" />
              </div>
            }
          >
            I used ChatGPT to turn the drawings into pixel art.
          </Step>
          <Step title="03  Rebuilt in Unity 2D" media={<Figure src={img("unity-scene.jpg")} alt="The Unity 2D editor with the Tree, Grown Together 2.0 title screen in the Scene view, the scene hierarchy on the left and the Roots sprite selected in the Inspector" />}>
            I designed the game loop and how each sensor drives the game, then used Claude MCP to speed up scene setup and C#
            scripting.
          </Step>
        </Steps>

        <h3>04  Design the arcade box around the player</h3>
        <p>I modeled the whole cabinet in Blender before cutting any wood. Each step below shows the model next to the finished build.</p>
        <Steps>
          <Step
            title="01  Slope the platform toward the player"
            media={
              <Compare
                model={<Figure small src={img("blender-platform.jpg")} ratio="3 / 2" caption="Blender model" alt="Blender render of the controller platform and its box, showing how the sloped platform slots into the panels" mediaStyle={{ objectPosition: "50% 45%" }} />}
                built={<Figure small src={img("sloped-platform.jpg")} ratio="3 / 2" caption="Built" alt="Three-quarter view of the cabinet showing the controller platform angled toward the player in front of the screen" mediaStyle={crop("35.5415% 83.8943%", "inset(47.6784% 36.6376% 9.1531% 20.2015%)")} />}
              />
            }
          >
            The controller platform slopes toward the player, so the whole flower bed is easy to see.
          </Step>
          <Step
            flipped
            title="02  Drill holes for the cables"
            media={
              <Compare
                model={<Figure small src={img("blender-cable-holes.jpg")} ratio="3 / 2" caption="Blender model" alt="Blender render of the full cabinet, with the cable slot and holes cut into the controller platform" mediaStyle={{ objectPosition: "50% 55%" }} />}
                built={<Figure small src={img("cable-holes.jpg")} ratio="3 / 2" caption="Built" alt="Inside the open back: cables running down from the platform to the breadboard" mediaStyle={crop("36.8269% 88.8448%", "inset(51.2172% 36.4227% 6.4307% 21.2326%)")} />}
              />
            }
          >
            Holes drilled in the platform let the cables drop down to the breadboard behind it.
          </Step>
          <Step
            title="03  Build a compartment for the monitor"
            media={
              <Compare
                model={<Figure small src={img("blender-monitor.jpg")} ratio="3 / 2" caption="Blender model" alt="Blender render of the inner panels and pillars under the monitor compartment" mediaStyle={{ objectPosition: "50% 60%" }} />}
                built={<Figure small src={img("monitor-compartment.jpg")} ratio="3 / 2" caption="Built" alt="Angled back view with the panel removed: the portable monitor seated in its compartment above a slotted wooden support, wiring below" mediaStyle={crop("43.3141% 48.2626%", "inset(19.1091% 22.4507% 20.485% 17.1547%)")} />}
              />
            }
          >
            A compartment made to fit my exact portable monitor, which slides in perfectly. Wood panels underneath hold it
            and keep the whole structure sturdy.
          </Step>
          <Step
            flipped
            title="04  Make the back panel slide"
            media={
              <Compare
                model={<Figure small src={img("blender-back-panel.jpg")} ratio="3 / 2" caption="Blender model: first back panel" alt="Blender render of the cabinet from the back, showing the first iteration of the back panel" mediaStyle={{ objectPosition: "50% 55%" }} />}
                built={<Figure small src={img("back-panel.jpg")} ratio="3 / 2" caption="Built" alt="The closed sliding back panel with a half-moon opening at the bottom for the cables" />}
              />
            }
          >
            The sliding back panel, cut from discarded plywood, with a half-moon opening for the cables.
          </Step>
          <Step
            title="05  Get it ready for laser cutting"
            media={
              <div className="compare" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.5fr)" }}>
                <Figure small src={img("blender-joints.jpg")} ratio="1 / 1" caption="Finger joints in Blender" alt="Close-up Blender render of the interlocking finger joints at the cabinet corner" />
                <Figure small src={img("lasercut-layout.png")} ratio="3 / 2" caption="The laser-cut layout in Illustrator" alt="Overview of the Illustrator file: every cabinet panel laid out as red cut lines and labeled, including the back panels, base, sides, bezel, top, deck, screen rails and shelf posts" mediaStyle={{ objectFit: "contain", background: "#fff" }} />
              </div>
            }
            extra={<a className="download-link" href={asset("/files/arcadebox_final.zip")} download="arcadebox_final.zip">See my Blender file ↓</a>}
          >
            With Claude’s help, I added kerf to the joints in Blender and turned the panels into an Illustrator file for
            laser cutting.
          </Step>
        </Steps>
      </Section>
    </ProjectLayout>
  );
}

/* A Blender render next to the photo of the finished build. */
function Compare({ model, built }: { model: React.ReactNode; built: React.ReactNode }) {
  return (
    <div className="compare">
      {model}
      {built}
    </div>
  );
}
