import { useEffect } from "react";
import ProjectLayout from "@/components/ProjectLayout";
import Media from "@/components/Media";

const stages = [
  {
    stage: "🌱 Sprout",
    input: "Tilt the sprayer, turn the knob low",
    check: "Very little water. Seedlings drown easily.",
    output: "Trunk begins to grow; soil darkens",
  },
  {
    stage: "🪵 Trunk",
    input: "Spray and shine light softly, hold steady",
    check: "Narrow water range plus gentle light",
    output: "Trunk and branches appear",
  },
  {
    stage: "🍃 Leaves",
    input: "Water to max, bright light, hold",
    check: "Water near max plus strong light",
    output: "Canopy of leaves bursts out",
  },
  {
    stage: "🌸 Bloom",
    input: "Pull back: gentle water, medium light",
    check: "Low-mid water plus medium light",
    output: "Flowers bloom; completion moment",
  },
];

export default function TreeGrownTogether() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ProjectLayout active="tree-grown-together">

        <section className="pj-top">
          <h1 className="pj-title">Tree, Grown Together</h1>
          <p className="pj-lede">
            A collaborative installation where two people grow a digital tree by shining a flashlight sun and spraying
            water.
          </p>
        </section>

        <section className="pj-hero">
          <Media label="The Tree, Grown Together controller and screen set up at the ITP 2025 Winter Show" src="/images/tree-grown-together/hero.jpg" />
          <p className="pj-caption">Tree, Grown Together at the ITP 2025 Winter Show</p>
        </section>

        <div className="pj-column">
          <p className="pj-facts">
            <span><b>Role</b> Concept, Interaction Design, Fabrication, Programming</span>
            <span><b>Tools</b> Arduino, p5.js, WebSerial, Soft Fabrication</span>
            <span><b>Medium</b> Interactive Installation, Physical Computing</span>
            <span><b>Year</b> 2025</span>
          </p>

          <section className="pj-section">
            <h2>Overview</h2>
            <p>
              <em>Tree, Grown Together</em> is a collaborative educational game where two participants use a sun and
              a water sprayer to nurture a digital tree together. Hidden sensors inside handcrafted objects translate their
              actions into a living p5.js animation of a tree growing, revealing a simple idea: growth isn’t something we
              achieve alone.
            </p>
          </section>

          <Media label="The full Tree, Grown Together setup: a tablet running the p5.js game above the felt-and-wood controller with its rope sprayer" src="/images/tree-grown-together/entire-view.jpg" ratio="4 / 5" />
          <p className="pj-caption pj-left" style={{ marginBottom: 52 }}>The whole setup: the screen and the handmade controller.</p>

          <section className="pj-section">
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
              would be to nurture yourself with the same patience you would give your favorite plant. That thought became{" "}
              <em>Tree, Grown Together</em>.
            </p>
          </section>

          <section className="pj-section">
            <h2>Key decisions</h2>

            <div className="pj-decision">
              <h3><span>01</span> Make it impossible to do alone</h3>
              <p>
                Each of two players gets one object: a sun (a flashlight) or a water sprayer on the controller. Following
                the on-screen instructions, they shine light on the soil and water it with the sprayer. Every successful
                interaction moves the tree to its next stage, from a tiny sprout to a full tree. No single person can
                complete every step, which mirrors the idea that growth depends on many forms of support.
              </p>
              <div className="pj-pair">
                <div>
                  <Media label="Hands holding the rope-wrapped water sprayer and turning the water-level knob" src="/images/tree-grown-together/sprayer-and-knob.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">The water sprayer and the knob that adjusts the water level.</p>
                </div>
                <div>
                  <Media label="A flashlight shining onto the felt flowers in front of the game screen" src="/images/tree-grown-together/flashlight-sun.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">The flashlight as the sun.</p>
                </div>
              </div>
            </div>

            <div className="pj-decision">
              <h3><span>02</span> Hide the technology in soft, handmade objects</h3>
              <p>
                Rather than exposing electronics, I wanted the technology to disappear into the experience. The sensors sit
                inside soft, handcrafted objects so the controller feels like a toy.
              </p>
              <Media label="The full controller: felt soil and flowers on a laser-cut wooden box, with the rope sprayer" src="/images/tree-grown-together/controller.jpg" />
              <p className="pj-caption pj-left">Entire view of the controller. The sensors are hidden in the soft materials during fabrication.</p>
              <div className="pj-pair">
                <div>
                  <Media label="The IR transmitter hidden in the tip of the sprayer" src="/images/tree-grown-together/ir-transmitter.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">The IR break-beam transmitter, hidden in the sprayer.</p>
                </div>
                <div>
                  <Media label="The sprayer pointed at the IR receiver on the blue flower" src="/images/tree-grown-together/ir-receiver.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">Its receiver, attached to the blue flower.</p>
                </div>
              </div>
              <div className="pj-pair">
                <div>
                  <Media label="A photoresistor in the center of the yellow felt flower" src="/images/tree-grown-together/photoresistor-yellow.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">A photoresistor hidden in the yellow flower…</p>
                </div>
                <div>
                  <Media label="A photoresistor in the center of the red felt flower" src="/images/tree-grown-together/photoresistor-red.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">…and another in the red flower.</p>
                </div>
              </div>
              <div className="pj-pair">
                <div>
                  <Media label="The open back of the controller box with the wiring inside" src="/images/tree-grown-together/controller-interior.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">All the wiring sits inside the controller.</p>
                </div>
                <div>
                  <Media label="The water-level knob and the hole for the sprayer cord on the wooden box" src="/images/tree-grown-together/water-level-knob.jpg" ratio="4 / 3" />
                  <p className="pj-caption pj-left">Holes in the laser-cut box for the water-level knob and the sprayer cord.</p>
                </div>
              </div>
            </div>

            <div className="pj-decision">
              <h3><span>03</span> Treat growth as a forward-only state machine</h3>
              <p>
                An Arduino reads the sensor values, and sends the values to a p5.js sketch through WebSerial. Each growth
                stage has its own comfort zone for water and light. Both players have to bring their values into the zone
                at the same time and hold them steady for consecutive readings before the tree levels up.
              </p>
              <div className="pj-table-wrap">
                <table className="pj-table">
                  <thead>
                    <tr>
                      <th>Stage</th>
                      <th>Players do</th>
                      <th>p5.js checks</th>
                      <th>Screen shows</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stages.map(row => (
                      <tr key={row.stage}>
                        <td>{row.stage}</td>
                        <td>{row.input}</td>
                        <td>{row.check}</td>
                        <td>{row.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="pj-pair">
                <Media label="Close-up of the on-screen light gauge while the flashlight shines on a flower" src="/images/tree-grown-together/light-gauge-green.jpg" ratio="4 / 3" />
                <Media label="Close-up of the on-screen light gauge with a different light level" src="/images/tree-grown-together/light-gauge-red.jpg" ratio="4 / 3" />
              </div>
              <p className="pj-caption pj-left">The gauge on the right of the screen shows whether the light level is in the comfort zone.</p>
              <p>
                <a className="pj-view" href="https://editor.p5js.org/sc8142/full/Q-yHwU1fd" target="_blank" rel="noopener noreferrer">
                  Try the p5.js sketch →
                </a>
              </p>
            </div>
          </section>
        </div>

        <section className="pj-wide-section">
          <div className="pj-column">
            <h2 className="pj-h2">Growth stages</h2>
          </div>
          <ol className="pj-steps">
            {[
              { title: "Nurture the sprout 🌱", src: "sprout.png", alt: "Sprout" },
              { title: "Grow the trunk 🪵", src: "trunk.png", alt: "Trunk" },
              { title: "Grow the leaves 🍃", src: "leaves.png", alt: "Leaves" },
              { title: "Bloom 🌸", src: "fullgrowntree.png", alt: "Bloom" },
            ].map(({ title, src, alt }, index) => (
              <li key={title}>
                <Media label={`Stage ${index + 1} screen: ${alt}`} src={`/images/tree-grown-together/${src}`} ratio="3 / 2" />
                <h3><span>{String(index + 1).padStart(2, "0")}</span> {title}</h3>
              </li>
            ))}
          </ol>
        </section>

        <section className="pj-wide-section">
          <div className="pj-column">
            <h2 className="pj-h2">Outcome</h2>
            <p className="pj-text">People interacting with Tree, Grown Together at the ITP 2025 Winter Show.</p>
          </div>
          <div className="pj-pair">
            <Media label="Visitors at the Winter Show, photo 1" ratio="4 / 3" />
            <Media label="Visitors at the Winter Show, photo 2" ratio="4 / 3" />
          </div>
        </section>
    </ProjectLayout>
  );
}
