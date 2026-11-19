import ProjectLayout, { Figure, ProcessDivider, Section, Step, Steps, num } from "@/components/ProjectLayout";

const img = (file: string) => `/images/mapo-tofu-maybe/${file}`;

const steps = [
  { title: "Game start", text: "Wave a hand to begin.", alt: "Step 1 screen: game start", image: "web/start.jpg" },
  { title: "Pick the ingredients", text: "Shop whatever you like. You get to decide what to cook and what not.", alt: "Step 2 screen: ingredient shop", image: "web/pick-ingredient.jpg" },
  { title: "Choose a cookware", text: "Pick the pot or pan the dish is made in.", alt: "Step 3 screen: cookware choice", image: "web/pick-a-cookware.jpg" },
  { title: "Turn on the fire", text: "Put the ingredients in, in the order you like. A window on the right transcribes your steps into a recipe.", alt: "Step 4 screen: cooking with recipe window", image: "web/putting-in-ingredients-in-your-order.jpg" },
  { title: "Let it cook", text: "Ready? Let it cook for a bit.", alt: "Step 5 screen: cooking", image: "web/cooking.jpg" },
  { title: "Your own Mapo Tofu", text: "The system generates a dish from your choices.", alt: "Step 6 screen: generated dish", image: "web/you-get-your-mapo-tofu.jpg" },
  { title: "Share your recipe", text: "Choose to showcase the result, and the process behind it, with others.", alt: "Step 7 screen: share", image: "web/add-to-collection.jpg" },
  { title: "The Great Wall of Mapo Tofu", text: "Everyone’s Mapo Tofu is preserved on the wall.", alt: "Step 8 screen: Great Wall of Mapo Tofu", image: "web/the-great-wall-of-mapo-tofu.jpg" },
];

export default function MapoTofu() {
  return (
    <ProjectLayout
      title="Mapo Tofu, Maybe"
      lede="An interactive exhibition about food heritage where visitors cook their own Mapo Tofu with their hands, and add it to a shared wall of recipes."
      hero={
        <Figure
          hero
          src={img("hero.jpg")}
          alt="A visitor using hand gestures to drag ingredients on a large Mapo Tofu, Maybe screen"
          ratio="936 / 526"
          caption="People interacting with Mapo Tofu, Maybe at the ITP 2026 Spring Show"
        />
      }
      facts={[
        ["My role", "Concept, Interaction Design, Development"],
        ["Partner", "Althea Xiu (all visual design)"],
        ["Tools", "Webcam hand tracking, Claude AI, Gemini Nano Banana Pro API"],
        ["Year", "2026"],
      ]}
      sections={[
        { id: "overview", label: "Overview" },
        { id: "key-decisions", label: "Key decisions" },
      ]}
    >
      <Section id="overview" title="Overview">
        <p>
          <em>Mapo Tofu, Maybe</em> is an interactive exhibition that brings to life the food and cultural heritage
          research of scholar and NYU professor Fabio Parasecoli.
        </p>
        <p>
          Through Mapo Tofu, a traditional Sichuan dish with countless variations across Asian countries and cultures, the
          exhibition embodies a key idea from Parasecoli’s research: food heritage is shaped through a process of
          co-creation, there isn’t an “orthodox” recipe for a dish. Reimagined as a participatory museum,{" "}
          <em>Mapo Tofu, Maybe</em> invites visitors to craft their own version of Mapo Tofu and share their recipes and
          final product with others.
        </p>
        <Figure
          video={img("visitors-cooking.mp4")}
          loop
          ratio="16 / 9"
          alt="Visitors using hand gestures to cook their own Mapo Tofu on the projected screen"
          caption="Visitors cooking their own Mapo Tofu at the ITP 2026 Spring Show."
        />
      </Section>

      <ProcessDivider />

      <Section id="key-decisions" title="Key decisions">
        <h3>01  Key Technical Decision</h3>
        <p>
          Designed by human hands and built with Claude Code, the project runs as a web-based experience. The system
          connects to the Gemini Nano Banana API, which generates a unique Mapo Tofu for each participant based on their
          choice of ingredients.
        </p>
        <h3>02  User Flow At A Glance</h3>
        <p>Participants make their own Mapo Tofu through a projected interface mapped to the webcam’s detection area.</p>
        <Steps>
          {steps.map((step, i) => (
            <Step
              key={step.title}
              flipped={i % 2 === 1}
              title={`${num(i)}  ${step.title}`}
              media={<Figure src={img(step.image)} alt={step.alt} ratio="16 / 10" />}
            >
              {step.text}
            </Step>
          ))}
        </Steps>
      </Section>

      <Section>
        <Figure
          video={img("user-flow.mp4")}
          ratio="4 / 3"
          alt="The complete Mapo Tofu, Maybe user flow, from waving to start through cooking to the shared wall of recipes"
          caption="The complete user flow."
        />
      </Section>
    </ProjectLayout>
  );
}
