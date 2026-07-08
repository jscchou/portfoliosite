/* Hover the "Recent Work" list to preview each project in the
   feature panel. Clicking a title still opens its own page. */

const projects = {
  tree: {
    title: "Tree, Grown Together",
    year: "2025",
    medium: "Interactive Installation, Physical Computing",
    tools: "Arduino, p5.js, WebSerial, Soft Fabrication",
    role: "Concept, Interaction Design, Fabrication, Programming",
    desc: "An Arduino- and p5.js-powered collaborative experience exploring resilience, care, and collective growth through the metaphor of nurturing a tree.",
    href: "tree-grown-together.html",
  },
  mapo: {
    title: "Mapo Tofu, Maybe",
    year: "2024",
    medium: "Generative Illustration, Web",
    tools: "p5.js, JavaScript",
    role: "Concept, Design, Programming",
    desc: "A playful generative cookbook that reimagines a family recipe a little differently every time it is opened.",
    href: "mapo-tofu-maybe.html",
  },
  dino: {
    title: "Dino Poem",
    year: "2024",
    medium: "Creative Coding, Text",
    tools: "JavaScript, RiTa.js",
    role: "Concept, Writing, Programming",
    desc: "A small machine that writes tiny dinosaur poems, somewhere between nonsense and tenderness.",
    href: "dino-poem.html",
  },
};

const capTitle = document.getElementById("cap-title");
const capDesc  = document.getElementById("cap-desc");
const capView  = document.getElementById("cap-view");
const capMeta  = document.getElementById("cap-meta");
const items    = document.querySelectorAll(".rw-list li");

function show(key) {
  const p = projects[key];
  if (!p) return;
  capTitle.textContent = p.title;
  capDesc.textContent  = p.desc;
  capView.setAttribute("href", p.href);
  capMeta.querySelector('[data-f="year"]').textContent   = p.year;
  capMeta.querySelector('[data-f="medium"]').textContent = p.medium;
  capMeta.querySelector('[data-f="tools"]').textContent  = p.tools;
  capMeta.querySelector('[data-f="role"]').textContent   = p.role;

  items.forEach((li) => {
    li.classList.toggle("active", li.querySelector("a").dataset.key === key);
  });
}

items.forEach((li) => {
  const key = li.querySelector("a").dataset.key;
  li.addEventListener("mouseenter", () => show(key));
});
