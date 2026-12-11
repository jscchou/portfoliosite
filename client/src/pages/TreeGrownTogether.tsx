import ProjectPage, { StageHero, TitleBand } from "@/components/ProjectPage";
import { asset } from "@/lib/asset";

const img = (file: string) => asset(`/images/tree-grown-together/${file}`);

function Fig({ file, alt, caption, ratio }: { file: string; alt: string; caption: string; ratio?: string }) {
  return (
    <figure>
      <img src={img(file)} alt={alt} loading="lazy" style={ratio ? { aspectRatio: ratio } : undefined} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const STAGES = [
  ["sprout.png", "Stage 1 screen: the sprout", "01  Nurture the sprout"],
  ["trunk.png", "Stage 2 screen: the trunk", "02  Grow the trunk"],
  ["leaves.png", "Stage 3 screen: the leaves", "03  Grow the leaves"],
  ["fullgrowntree.png", "Stage 4 screen: the tree in bloom", "04  Bloom"],
];

export default function TreeGrownTogether() {
  return (
    <ProjectPage title="Tree, Grown Together 1.0" more={["tree-grown-together-2", "mapo-tofu-maybe", "flying-kiwi"]}>
      <StageHero
        src={asset("/images/home/tree-grown-together.jpg")}
        alt="The Tree, Grown Together controller of felt flowers on a wooden box, in front of a screen"
      />
      <TitleBand
        title="Tree, Grown Together 1.0"
        lede="A collaborative educational game where two people grow a digital tree by shining a flashlight sun and spraying water."
        meta={[
          { label: "My role", value: "Concept, Interaction Design, Fabrication, Programming (Solo Project)" },
          { label: "Tools", value: "Arduino, p5.js, WebSerial, Soft Fabrication, Gemini AI" },
          { label: "Year", value: "2025" },
        ]}
      />

      <div className="wrap article-main">
        <div className="article">
          <section id="overview">
            <h2>Overview</h2>
            <p>
              Tree, Grown Together is a collaborative educational installation where two participants use a sun and a
              water sprayer to nurture a digital tree together. Hidden sensors inside handcrafted objects translate their
              actions into a living p5.js animation of a tree growing, revealing the idea: growth is an collaborative act
              that require resilience.
            </p>
          </section>

          <div className="divider">
            <span aria-hidden="true" />
            <p>Process &amp; documentation</p>
            <span aria-hidden="true" />
          </div>

          <section id="the-idea">
            <h2>The Idea</h2>
            <p>
              I’m a terrible gardener. None of my succulents have survived. Yet gardening has become one of the most
              inspiring things I’ve done. It taught me that growth is rarely linear: sometimes you put in so much effort and
              nothing happens, and sometimes, after weeks of wondering why a plant refuses to bloom, you wake up to flowers
              that weren’t there the night before. The only thing you can do is keep showing up.
            </p>
            <p>
              It also taught me that growth is never a solo act. Sunlight, water, soil, temperature and care are each not
              enough alone, but together they create the conditions for something to flourish. I had just turned 29 when
              this idea came to me in the winter of 2025. If I could tell my younger self one thing about growing older, it
              would be to nurture yourself with the same patience you would give your favorite plant. That thought became
              Tree, Grown Together.
            </p>
          </section>

          <section id="key-decisions">
            <h2>Key decisions</h2>
            <h3>{"01  Make it impossible to do alone"}</h3>
            <p>
              Each of two players gets one object: a sun (a flashlight) or a water sprayer on the controller. Following the
              on-screen instructions, they shine light on the soil and water it with the sprayer. Every successful
              interaction moves the tree to its next stage, from a tiny sprout to a full tree. No single person can
              complete every step, which mirrors the idea that growth depends on many forms of support.
            </p>
            <div className="grid-2">
              <Fig file="sprayer-and-knob.jpg" alt="Hands holding the rope-wrapped water sprayer and turning the water-level knob" caption="The water sprayer and the knob that adjusts the water level." />
              <Fig file="flashlight-sun.jpg" alt="A flashlight shining onto the felt flowers in front of the game screen" caption="The flashlight as the sun." />
            </div>

            <h3>{"02  Hide the technology in soft, handmade objects"}</h3>
            <p>
              I wanted the technology to disappear into the experience. The sensors sit inside soft, handcrafted objects so
              the controller feels like a toy.
            </p>
            <Fig file="controller.jpg" ratio="2000 / 1493" alt="The full controller: felt soil and flowers on a laser-cut wooden box, with the rope sprayer" caption="Entire view of the controller. The sensors are hidden in the soft materials during fabrication." />
            <div className="grid-2">
              <Fig file="ir-transmitter.jpg" alt="The IR transmitter hidden in the tip of the sprayer" caption="The IR break-beam transmitter, hidden in the sprayer." />
              <Fig file="ir-receiver.jpg" alt="The sprayer pointed at the IR receiver on the blue flower" caption="Its receiver, attached to the blue flower." />
              <Fig file="photoresistor-yellow.jpg" alt="A photoresistor in the center of the yellow felt flower" caption="A photoresistor hidden in the yellow flower…" />
              <Fig file="photoresistor-red.jpg" alt="A photoresistor in the center of the red felt flower" caption="…and another in the red flower." />
              <Fig file="controller-interior.jpg" alt="The open back of the controller box with the wiring inside" caption="All the wiring sits inside the controller." />
              <Fig file="water-level-knob.jpg" alt="The water-level knob and the hole for the sprayer cord on the wooden box" caption="Holes in the laser-cut box for the water-level knob and the sprayer cord." />
            </div>

            <h3>{"03  Treat growth as a forward-only state machine"}</h3>
            <p>
              An Arduino reads the sensor values, and sends the values to a p5.js sketch through WebSerial. Each growth stage
              has its own comfort zone for water and light. Both players have to bring their values into the zone at the
              same time and hold them steady for consecutive readings before the tree levels up.
            </p>
            <div className="grid-2">
              <img className="img-43" src={img("light-gauge-green.jpg")} alt="Close-up of the on-screen light gauge while the flashlight shines on a flower" loading="lazy" />
              <img className="img-43" src={img("light-gauge-red.jpg")} alt="Close-up of the on-screen light gauge with a different light level" loading="lazy" />
            </div>
            <p className="small">The gauge on the right of the screen shows whether the light level is in the comfort zone.</p>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th style={{ width: "14.5%" }}>Stage</th>
                    <th style={{ width: "27.6%" }}>Players do</th>
                    <th style={{ width: "27.6%" }}>p5.js checks</th>
                    <th>Screen shows</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Sprout</td><td>Tilt the sprayer, turn the knob low</td><td>Very little water. Seedlings drown easily.</td><td>Trunk begins to grow; soil darkens</td></tr>
                  <tr><td>Trunk</td><td>Spray and shine light softly, hold steady</td><td>Narrow water range plus gentle light</td><td>Trunk and branches appear</td></tr>
                  <tr><td>Leaves</td><td>Water to max, bright light, hold</td><td>Water near max plus strong light</td><td>Canopy of leaves bursts out</td></tr>
                  <tr><td>Bloom</td><td>Pull back: gentle water, medium light</td><td>Low-mid water plus medium light</td><td>Flowers bloom; completion moment</td></tr>
                </tbody>
              </table>
            </div>

            <p style={{ fontSize: 15, lineHeight: "22px" }}>
              <a className="text-link" href="https://editor.p5js.org/sc8142/full/Q-yHwU1fd" target="_blank" rel="noopener noreferrer">Try the p5.js sketch →</a>
            </p>

            <div className="grid-2 is-loose">
              {STAGES.map(([file, alt, label]) => (
                <div key={file} className="stage-shot">
                  <img src={img(file)} alt={alt} loading="lazy" />
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </ProjectPage>
  );
}
