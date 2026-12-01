(() => {
const { resume } = window;

const $ = (sel, root = document) => root.querySelector(sel);

// Minimal element helper: h("p", { class: "x" }, "text", childNode)
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(child));
  }
  return el;
}

const icons = {
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
};

function icon(name) {
  const span = document.createElement("span");
  span.className = "icon";
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  return span;
}

function contactLinks() {
  const { email, phone, linkedin, github } = resume.contact;
  const handle = (url) => url.replace(/^https?:\/\/(www\.)?/, "");
  return [
    h("a", { class: "pill", href: `mailto:${email}` }, icon("mail"), email),
    phone && h("a", { class: "pill", href: `tel:${phone.replace(/\s/g, "")}` }, icon("phone"), phone),
    h("a", { class: "pill", href: linkedin, target: "_blank", rel: "noopener" }, icon("linkedin"), handle(linkedin)),
    h("a", { class: "pill", href: github, target: "_blank", rel: "noopener" }, icon("github"), handle(github)),
  ];
}

function renderHero() {
  document.title = `${resume.name} — ${resume.title}`;
  $("#hero").append(
    h("div", { class: "hero-id" },
      resume.photo && h("img", { class: "avatar", src: resume.photo, alt: `Photo of ${resume.name}`, width: 120, height: 120 }),
      h("div", {},
        h("p", { class: "eyebrow" }, icon("pin"), resume.location),
        h("h1", {}, resume.name),
      ),
    ),
    h("p", { class: "role" }, resume.title),
    h("p", { class: "tagline" }, resume.tagline.join("  ·  ")),
    h("div", { class: "contact" },
      contactLinks(),
      resume.pdf && h("a", { class: "pill pill-solid", href: resume.pdf, download: true }, icon("download"), "Download PDF"),
    ),
  );
  $("#highlights").append(
    ...resume.highlights.map((item) =>
      h("li", { class: "stat" }, h("strong", {}, item.value), h("span", {}, item.label)),
    ),
  );
}

function renderProfile() {
  $("#profile .body").append(h("p", { class: "lede" }, resume.profile));
}

function renderSkills() {
  $("#skills .body").append(
    h("dl", { class: "skills" },
      resume.skills.map(({ group, items }) => [
        h("dt", {}, group),
        h("dd", {}, items.map((skill) => h("button", { class: "chip", type: "button", "data-skill": skill }, skill))),
      ]),
    ),
  );
}

function stackList(stack) {
  return h("ul", { class: "stack", "aria-label": "Tech stack" }, stack.map((s) => h("li", {}, s)));
}

function bulletList(bullets) {
  return h("ul", { class: "bullets" }, bullets.map((b) => h("li", {}, b)));
}

function renderExperience() {
  $("#experience .body").append(
    h("ol", { class: "timeline" },
      resume.experience.map((job) =>
        h("li", { class: "job" },
          h("header", { class: "job-head" },
            h("div", {},
              h("h3", {}, job.role),
              h("p", { class: "company" }, job.company),
            ),
            h("p", { class: "period" }, job.period),
          ),
          job.summary && h("p", { class: "summary" }, job.summary),
          job.bullets && bulletList(job.bullets),
          job.projects && h("div", { class: "projects" },
            job.projects.map((p) =>
              h("article", { class: "project", "data-stack": p.stack.join("|") },
                h("h4", {}, p.name, h("span", { class: "project-role" }, p.role)),
                stackList(p.stack),
                bulletList(p.bullets),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function renderEducation() {
  $("#education .body").append(
    h("div", { class: "two-col" },
      h("div", {},
        h("h3", { class: "mini" }, "Education"),
        h("ul", { class: "plain" },
          resume.education.map((e) => h("li", {}, h("strong", {}, e.degree), h("span", {}, e.school))),
        ),
      ),
      h("div", {},
        h("h3", { class: "mini" }, "Languages"),
        h("ul", { class: "plain" },
          resume.languages.map((l) => h("li", {}, h("strong", {}, l.name), h("span", {}, l.level))),
        ),
      ),
    ),
  );
}

function renderFooter() {
  $("#footer").append(
    h("p", {}, `© ${new Date().getFullYear()} ${resume.name}`),
    h("div", { class: "contact" }, contactLinks()),
  );
}

// Clicking a skill chip highlights the client projects that used it.
function setupSkillFilter() {
  const status = $("#filter-status");
  let active = null;

  function apply(skill) {
    active = active === skill ? null : skill;
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.skill === active)));
    let matches = 0;
    document.querySelectorAll(".project").forEach((p) => {
      const hit = active && p.dataset.stack.toLowerCase().includes(active.toLowerCase());
      p.classList.toggle("is-match", Boolean(hit));
      p.classList.toggle("is-dim", Boolean(active && !hit));
      if (hit) matches++;
    });
    document.body.classList.toggle("filtering", Boolean(active));
    status.textContent = active
      ? matches
        ? `${matches} project${matches > 1 ? "s" : ""} at 3Pillar used ${active}.`
        : `${active}: used outside the 3Pillar projects listed below.`
      : "";
    status.hidden = !active;
  }

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) apply(chip.dataset.skill);
  });
  status.addEventListener("click", () => active && apply(active));
}

function setupTheme() {
  const root = document.documentElement;
  const button = $("#theme-toggle");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  if (saved) root.dataset.theme = saved;

  button.addEventListener("click", () => {
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });
}

function setupNavHighlight() {
  const links = [...document.querySelectorAll(".nav a[href^='#']")];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
}

renderHero();
renderProfile();
renderSkills();
renderExperience();
renderEducation();
renderFooter();
setupSkillFilter();
setupTheme();
setupNavHighlight();
})();
