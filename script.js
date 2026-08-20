// Année dynamique
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");
navToggle.addEventListener("click", () => {
  const open = navList.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
navList.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navList.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }),
);

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navlink");
const setActive = () => {
  let current = "home";
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120) current = sec.id;
  });
  navLinks.forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + current),
  );
};
window.addEventListener("scroll", setActive, { passive: true });
setActive();

// Terminal typing animation
const termBody = document.getElementById("termBody");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const lines = [
  { cmd: "whoami", out: "edem.esseh — Étudiant en Informatique, IAI-Togo" },
  {
    cmd: "cat mission.txt",
    out: "Concevoir des réseaux fiables. Coder des interfaces qui tiennent la route.",
  },
  {
    cmd: "echo $STATUS",
    out: "Disponible pour projets, stages et opportunités.",
  },
];

function renderStatic() {
  termBody.innerHTML = lines
    .map(
      (l) =>
        `<div class="term-line"><span class="term-prompt">edem@iai-togo:~</span>${l.cmd}<span class="term-output">${l.out}</span></div>`,
    )
    .join("");
}

async function typeSequence() {
  for (const l of lines) {
    const lineEl = document.createElement("div");
    lineEl.className = "term-line";
    const promptEl = document.createElement("span");
    promptEl.className = "term-prompt";
    promptEl.textContent = "edem@iai-togo:~";
    const cmdSpan = document.createElement("span");
    const caret = document.createElement("span");
    caret.className = "caret";
    lineEl.appendChild(promptEl);
    lineEl.appendChild(cmdSpan);
    lineEl.appendChild(caret);
    termBody.appendChild(lineEl);

    for (let i = 0; i < l.cmd.length; i++) {
      cmdSpan.textContent += l.cmd[i];
      await new Promise((r) => setTimeout(r, 28));
    }
    await new Promise((r) => setTimeout(r, 200));
    caret.remove();

    const outEl = document.createElement("span");
    outEl.className = "term-output";
    lineEl.appendChild(outEl);
    outEl.textContent = l.out;
    await new Promise((r) => setTimeout(r, 450));
  }
}

if (reduceMotion) {
  renderStatic();
} else {
  typeSequence();
}

// Reveal on scroll
const revealTargets = document.querySelectorAll(
  ".project-card, .meta-card, .terminal",
);
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
revealTargets.forEach((t) => {
  t.style.opacity = "0";
  t.style.transform = "translateY(16px)";
  io.observe(t);
});
