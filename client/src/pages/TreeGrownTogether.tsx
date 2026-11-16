import ProjectLayout, { Figure, Section, num } from "@/components/ProjectLayout";

const img = (file: string) => `/images/tree-grown-together/${file}`;

const stages = [
  { stage: "Sprout", players: "Tilt the sprayer, turn the knob low", checks: "Very little water. Seedlings drown easily.", screen: "Trunk begins to grow; soil darkens" },
  { stage: "Trunk", players: "Spray and shine light softly, hold steady", checks: "Narrow water range plus gentle light", screen: "Trunk and branches appear" },
  { stage: "Leaves", players: "Water to max, bright light, hold", checks: "Water near max plus strong light", screen: "Canopy of leaves bursts out" },
  { stage: "Bloom", players: "Pull back: gentle water, medium light", checks: "Low-mid water plus medium light", screen: "Flowers bloom; completion moment" },
];

const stageScreens = [
  { title: "Nurture the sprout", file: "sprout.png", alt: "Stage 1 screen: the sprout" },
  { title: "Grow the trunk", file: "trunk.png", alt: "Stage 2 screen: the trunk" },
  { title: "Grow the leaves", file: "leaves.png", alt: "Stage 3 screen: the leaves" },
  { title: "Bloom", file: "fullgrowntree.png", alt: "Stage 4 screen: the tree in bloom" },
];

const sensorPhotos = [
  { file: "ir-transmitter.jpg", alt: "The IR transmitter hidden in the tip of the sprayer", caption: "The IR break-beam transmitter, hidden in the sprayer." },
  { file: "ir-receiver.jpg", alt: "The sprayer pointed at the IR receiver on the blue flower", caption: "Its receiver, attached to the blue flower." },
  { file: "photoresistor-yellow.jpg", alt: "A photoresistor in the center of the yellow felt flower", caption: "A photoresistor hidden in the yellow flower…" },
  { file: "photoresistor-red.jpg", alt: "A photoresistor in the center of the red felt flower", caption: "…and another in the red flower." },
  { file: "controller-interior.jpg", alt: "The open back of the controller box with the wiring inside", caption: "All the wiring sits inside the controller." },
  { file: "water-level-knob.jpg", alt: "The water-level knob and the hole for the sprayer cord on the wooden box", caption: "Holes in the laser-cut box for the water-level knob and the sprayer cord." },
];

export default function TreeGrownTogether() {
  return (
    <ProjectLayout
      title="Tree, Grown Together 1.0"
      lede="A collaborative educational game where two people grow a digital tree by shining a flashlight sun and spraying water."
      hero={
        <Figure
          hero
          src={img("hero.jpg")}
          alt="The Tree, Grown Together controller and screen set up at the ITP 2025 Winter Show"
          ratio="936 / 604"
          caption="Tree, Grown Together at the ITP 2025 Winter Show"
        />
      }
      facts={[
        ["My role", "Concept, Interaction Design, Fabrication, Programming (Solo Project)"],
        ["Tools", "Arduino, p5.js, WebSerial, Soft Fabrication, Gemini AI"],
        ["Year", "2025"],
      ]}
      sections={[
        { id: "overview", label: "Overview" },
        { id: "the-idea", label: "The Idea" },
        { id: "key-decisions", label: "Key decisions" },
        { id: "outcome", label: "Outcome" },
      ]}
    >
      <Section id="overview" title="Overview">
        <p>
          Tree, Grown Together is a collaborative educational installation where two participants use a sun and a water
          sprayer to nurture a digital tree together. Hidden sensors inside handcrafted objects translate their actions
          into a living p5.js animation of a tree growing, revealing the idea: growth is an collaborative act that require
          resilience.
        </p>
      </Section>

      <Section id="the-idea" title="The Idea">
        <p>
          I’m a terrible gardener. None of my succulents have survived. Yet gardening has become one of the most inspiring
          things I’ve done. It taught me that growth is rarely linear: sometimes you put in so much effort and nothing
          happens, and sometimes, after weeks of wondering why a plant refuses to bloom, you wake up to flowers that
          weren’t there the night before. The only thing you can do is keep showing up.
        </p>
        <p>
          It also taught me that growth is never a solo act. Sunlight, water, soil, temperature and care are each not
          enough alone, but together they create the conditions for something to flourish. I had just turned 29 when this
          idea came to me in the winter of 2025. If I could tell my younger self one thing about growing older, it would be
          to nurture yourself with the same patience you would give your favorite plant. That thought became Tree, Grown
          Together.
        </p>
      </Section>

      <Section id="key-decisions" title="Key decisions">
        <h3>01  Make it impossible to do alone</h3>
        <p>
          Each of two players gets one object: a sun (a flashlight) or a water sprayer on the controller. Following the
          on-screen instructions, they shine light on the soil and water it with the sprayer. Every successful interaction
          moves the tree to its next stage, from a tiny sprout to a full tree. No single person can complete every step,
          which mirrors the idea that growth depends on many forms of support.
        </p>
        <div className="pair">
          <Figure src={img("sprayer-and-knob.jpg")} ratio="4 / 3" alt="Hands holding the rope-wrapped water sprayer and turning the water-level knob" caption="The water sprayer and the knob that adjusts the water level." />
          <Figure src={img("flashlight-sun.jpg")} ratio="4 / 3" alt="A flashlight shining onto the felt flowers in front of the game screen" caption="The flashlight as the sun." />
        </div>

        <h3>02  Hide the technology in soft, handmade objects</h3>
        <p>
          I wanted the technology to disappear into the experience. The sensors sit inside soft, handcrafted objects so the
          controller feels like a toy.
        </p>
        <Figure
          src={img("controller.jpg")}
          ratio="2000 / 1493"
          alt="The full controller: felt soil and flowers on a laser-cut wooden box, with the rope sprayer"
          caption="Entire view of the controller. The sensors are hidden in the soft materials during fabrication."
        />
        <div className="pair">
          {sensorPhotos.map(photo => (
            <Figure key={photo.file} src={img(photo.file)} ratio="4 / 3" alt={photo.alt} caption={photo.caption} />
          ))}
        </div>

        <h3>03  Treat growth as a forward-only state machine</h3>
        <p>
          An Arduino reads the sensor values, and sends the values to a p5.js sketch through WebSerial. Each growth stage
          has its own comfort zone for water and light. Both players have to bring their values into the zone at the same
          time and hold them steady for consecutive readings before the tree levels up.
        </p>
        <div className="pair">
          <Figure src={img("light-gauge-green.jpg")} ratio="4 / 3" alt="Close-up of the on-screen light gauge while the flashlight shines on a flower" />
          <Figure src={img("light-gauge-red.jpg")} ratio="4 / 3" alt="Close-up of the on-screen light gauge with a different light level" />
        </div>
        <p className="small">The gauge on the right of the screen shows whether the light level is in the comfort zone.</p>

        <div className="table-wrap">
          <table className="stage-table">
            <thead>
              <tr>
                <th style={{ width: "14.5%" }}>Stage</th>
                <th style={{ width: "27.6%" }}>Players do</th>
                <th style={{ width: "27.6%" }}>p5.js checks</th>
                <th>Screen shows</th>
              </tr>
            </thead>
            <tbody>
              {stages.map(row => (
                <tr key={row.stage}>
                  <td>{row.stage}</td><td>{row.players}</td><td>{row.checks}</td><td>{row.screen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: 15, lineHeight: "22px" }}>
          <a className="text-link" href="https://editor.p5js.org/sc8142/full/Q-yHwU1fd" target="_blank" rel="noopener noreferrer">
            Try the p5.js sketch →
          </a>
        </p>

        <div className="pair" style={{ rowGap: 24 }}>
          {stageScreens.map((screen, i) => (
            <div key={screen.title} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Figure src={img(screen.file)} ratio="370 / 208" alt={screen.alt} />
              <p className="step-title" style={{ fontSize: 17, lineHeight: "27px", fontWeight: 600, color: "var(--ink)", whiteSpace: "pre-wrap" }}>
                {`${num(i)}  ${screen.title}`}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="outcome" title="Outcome">
        <p>People interacting with Tree, Grown Together at the ITP 2025 Winter Show.</p>
        <div className="pair">
          <Figure ratio="370 / 208" alt="Visitors at the Winter Show, photo 1" />
          <Figure ratio="370 / 208" alt="Visitors at the Winter Show, photo 2" />
        </div>
      </Section>
    </ProjectLayout>
  );
}
