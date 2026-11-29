import ProjectLayout, { Figure, ProcessDivider, Section } from "@/components/ProjectLayout";

const img = (file: string) => `/images/flying-kiwi/${file}`;

const screenshots = [
  "The kiwi glides toward a floating island while an eel leaps from the sea, kiwi fruit floating nearby",
  "The kiwi flaps its leaf wings over the sea as an eel jumps beside a grassy island",
  "The kiwi lands smiling on a grassy island with all nine golden feathers collected, kiwi fruit rising into the sky",
  "A laughing kiwi flies over islands scattered with kiwi fruit",
  "The kiwi watches from an island as kiwi fruit and golden feathers burst into the sky",
  "The kiwi flaps happily above the islands with one heart left",
];

export default function FlyingKiwi() {
  return (
    <ProjectLayout
      title="Flying Kiwi"
      lede="A serene VR game where players become a kiwi bird with a big dream to fly."
      hero={
        <Figure
          hero
          video={img("hero.mp4")}
          loop
          ratio="991 / 703"
          alt="Gameplay: a kiwi bird stands on a grassy island by the sea, with floating islands, kiwi fruit to collect, a timer, hearts and a feather counter on screen"
          caption="Part of a playthrough: the kiwi bird is ready to take flight."
        />
      }
      factsLayout="wide"
      facts={[
        ["My role", "Producer, Concept Development, Music and Sound Design, UXUI, Multisensory Design"],
        [
          "Team",
          <>
            Michael Nadav - Art Director, Concept Development, All asset modeling, UXUI, Multisensory Design
            <br /><br />
            Bolong Xi - Technical Art Director, Concept Development, All Technical Structure Design and Implementation, UXUI
          </>,
        ],
        ["Tools", "Maya, Unreal Engine 5.8, Codex MCP, Fans, XR Headset"],
        ["Year", "2026"],
      ]}
      sections={[
        { id: "overview", label: "Overview" },
        { id: "producing", label: "Producing" },
        { id: "playthrough", label: "Playthrough" },
        { id: "playtest", label: "Playtest" },
        { id: "screenshots", label: "Screenshots" },
      ]}
    >
      <Section id="overview" title="Overview">
        <p>
          Flying Kiwi is a VR 3D platformer where players become a kiwi bird and fly from island to island, collecting
          kiwis within a time limit and avoiding the jumping eels. It is designed to feel serene: a calm, casual flight for
          players of all ages to unwind.
        </p>
      </Section>

      <ProcessDivider />

      <Section id="producing" title="Producing">
        <p>
          As producer, I set the scope and schedule for a 2-week build across a team of 3, and kept art, technical and
          sound work moving in parallel.
        </p>
        <h3>01  Keep the idea simple, playful and distinct enough to ship in two weeks</h3>
        <p>
          The core idea is simple: a kiwi bird, which can’t fly in real life, flies from island to island collecting kiwi
          fruit. The whole experience is meant to feel serene and peaceful rather than intense, and I made sure every
          decision we made served those two goals.
        </p>
        <h3>02  Sound and multisensory design</h3>
        <p>
          With a small team and a tight timeline, I also designed the sound and music, and connected a fan to Unreal
          Engine so it blows whenever the player glides. Players feel the wind as they fly.
        </p>
        <h3>03  Pitching and playtesting</h3>
        <p>
          I packaged the idea and prepared the pitch deck, and led our submission to the NYC XR Guild Playtest Day.
          During development, I also organized about 20 playtests with around 10 players.
        </p>
      </Section>

      <Section id="playthrough" title="Playthrough">
        <Figure
          video={img("playthrough.mp4")}
          ratio="4 / 3"
          alt="Flying Kiwi playthrough: the kiwi flies between floating islands, collects kiwi fruit and golden feathers, and dodges eels leaping from the sea"
        />
      </Section>

      <Section id="playtest" title="Playtest">
        <Figure video={img("playtest.mp4")} ratio="16 / 9" alt="Players testing Flying Kiwi in a VR headset" />
      </Section>

      <Section id="screenshots" title="Screenshots">
        <div className="pair">
          {screenshots.map((alt, i) => (
            <Figure key={alt} src={img(`screenshot-${i + 1}.jpg`)} ratio="4 / 3" alt={alt} />
          ))}
        </div>
      </Section>
    </ProjectLayout>
  );
}
