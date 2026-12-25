/* ==========================================================================
   M. Leela — Portfolio Content & Interactions
   Edit PORTFOLIO_CONFIG below to update your LinkedIn, GitHub, or copy.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  name: "M. Leela",
  email: "leelamanoharan1327@gmail.com",
  phone: "+91 7708404014",
  phoneHref: "tel:+917708404014",
  location: "Cuddalore, Tamil Nadu",
  resumePath: "assets/LEELA_MANOHARAN_RESUME.pdf",
  links: {
    github: "https://github.com/Leela01-ui",
    linkedin: "https://www.linkedin.com/in/leela-manoharan-704a372b0/",
  },
};

const PROJECTS = [
  {
    id: "cyberbullying-detection",
    title: "Cyberbullying Detection System",
    subtitle: "Machine Learning & Natural Language Processing",
    year: "2025",
    category: "ml",
    categoryLabel: "Machine Learning",
    image: "assets/project-nlp.jpg",
    imageAlt: "Translucent frosted sage glass planes organizing scattered terracotta pebbles on warm stone",
    summary:
      "An NLP-powered classification system that detects abusive language and cyberbullying in social media posts through a calm, easy-to-use text inspection interface.",
    highlight: "90% classification accuracy",
    stack: ["Python", "scikit-learn", "NLP", "Vectorization"],
    overview:
      "Built to make social spaces safer by automatically flagging abusive or harmful messages. The pipeline transforms noisy raw social media text into clean numerical features, evaluates multiple classification algorithms side by side, and surfaces predictions through a straightforward input interface where users can test text in real time.",
    pipeline: [
      "Raw Social Text",
      "Tokenization & Stopwords",
      "Vectorization",
      "scikit-learn Models",
      "Flagged Output (90% Acc.)",
    ],
    highlights: [
      "Built a machine learning model that flags cyberbullying and abusive language in social media posts.",
      "Preprocessed and cleaned raw text using NLP techniques including tokenization, stopword removal, and vectorization.",
      "Trained and compared classification algorithms in Python with scikit-learn, achieving 90% accuracy.",
      "Designed a simple interface allowing users to enter text and immediately see whether it is flagged.",
    ],
  },
  {
    id: "internals-reward-system",
    title: "Internals & Reward System",
    subtitle: "Full-Stack MERN Application",
    year: "2025",
    category: "fullstack",
    categoryLabel: "Full-Stack / MERN",
    image: "assets/project-mern.jpg",
    imageAlt: "Matte sage green ceramic plaques, linen ribbon, and brushed brass medallion on travertine plinths",
    summary:
      "A role-based full-stack web platform for managing student certificates, internal evaluations, and academic rewards with secure authentication and RESTful APIs.",
    highlight: "Admin & User role-based access",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    overview:
      "Streamlines how academic certificates and student reward records are submitted, verified, and tracked. Engineered across the complete MERN stack with distinct Admin and User authorization layers, clean RESTful API endpoints backed by MongoDB, and a responsive React interface built for day-to-day campus use.",
    pipeline: [
      "React Responsive UI",
      "Auth & Role Guard",
      "Node / Express REST API",
      "MongoDB Atlas / Local",
    ],
    highlights: [
      "End-to-end full-stack web application for managing student certificates and academic rewards.",
      "Implemented secure authentication with separate Admin and User access levels.",
      "Built structured RESTful APIs using Node.js, Express.js, and MongoDB.",
      "Crafted a responsive, accessible frontend interface with React and modern CSS.",
    ],
  },
  {
    id: "responsive-web-page",
    title: "Responsive Web Page",
    subtitle: "HTML, CSS & UI/UX Foundations",
    year: "2024",
    category: "frontend",
    categoryLabel: "Frontend / UI",
    image: "assets/project-web.jpg",
    imageAlt: "Harmoniously arranged matte stone, sage clay, and cotton paper cards with dried eucalyptus",
    summary:
      "A thoughtfully structured responsive web layout focused on clean typographic rhythm, visual hierarchy, and fluid adaptability across desktop and mobile screens.",
    highlight: "Fluid cross-device layout",
    stack: ["HTML5", "CSS3", "Responsive Design", "UI/UX"],
    overview:
      "Created as a focused frontend craft study applying core UI/UX design principles—balanced spacing, accessible contrast, and clean semantic structure—so the layout adapts gracefully across screen sizes without layout shifts or visual clutter.",
    pipeline: [
      "Semantic HTML5",
      "Visual Hierarchy",
      "Fluid CSS Layout",
      "Mobile Refinement",
    ],
    highlights: [
      "Designed a responsive website layout built with clean semantic HTML and CSS.",
      "Applied core UI/UX principles including balanced whitespace, legibility, and clear content flow.",
      "Ensured fluid adaptation across desktop, tablet, and narrow mobile viewports.",
    ],
  },
];

const SKILLS = [
  {
    id: "programming",
    group: "Programming",
    note: "Languages & logic",
    items: ["Java", "C", "C++", "Python"],
  },
  {
    id: "web",
    group: "Web Development",
    note: "Frontend craft",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: "backend",
    group: "Backend & Data",
    note: "MERN & APIs",
    items: ["Node.js", "Express.js", "MongoDB", "RESTful APIs"],
  },
  {
    id: "core",
    group: "CS Foundations",
    note: "Core engineering",
    items: ["Data Structures", "OOP", "DBMS", "Problem Solving"],
  },
  {
    id: "tools",
    group: "Developer Tools",
    note: "Workflow & testing",
    items: ["Git", "GitHub", "VS Code", "Postman", "MongoDB Compass"],
  },
  {
    id: "other",
    group: "Analytics & Cloud",
    note: "Insights & scale",
    items: ["Cloud Computing", "Data Analysis", "Excel", "Data Visualization"],
  },
];

/* ==========================================================================
   DOM Helpers & Storage
   ========================================================================== */

const STORAGE_KEYS = {
  theme: "leela_portfolio_theme",
  links: "leela_portfolio_links",
};

function getCustomLinks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.links) || "{}");
    return {
      github: (saved.github || PORTFOLIO_CONFIG.links.github || "").trim(),
      linkedin: (saved.linkedin || PORTFOLIO_CONFIG.links.linkedin || "").trim(),
    };
  } catch {
    return { ...PORTFOLIO_CONFIG.links };
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`${label} copied to clipboard`);
  } catch {
    showToast(`Could not copy ${label.toLowerCase()} automatically`);
  }
}

/* ==========================================================================
   Theme Switcher
   ========================================================================== */

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === "dark" ? "block" : "none";
      iconMoon.style.display = theme === "dark" ? "none" : "block";
    }
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light botanical theme" : "Switch to dark moss theme"
      );
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  } catch {
    savedTheme = null;
  }

  const initialTheme = savedTheme === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // Ignore storage errors
      }
      showToast(next === "dark" ? "Moss & Stone dark theme" : "Linen & Sage light theme");
    });
  }
}

/* ==========================================================================
   Header, Scroll Progress & Mobile Drawer
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) progressBar.style.width = `${pct}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 16);

    let activeId = "";
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 160) activeId = section.id;
    });
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* ==========================================================================
   Projects Grid, Filtering & Case Study Modal
   ========================================================================== */

let activeProjectFilter = "all";
let activeModalProjectId = null;

function renderProjects(filter = "all") {
  activeProjectFilter = filter;
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card ${filter !== "all" ? "is-filtered-compact" : ""}"
               tabindex="0"
               role="button"
               id="project-card-${project.id}"
               aria-label="Open case study for ${project.title}"
               data-project-id="${project.id}">
        <div class="project-media">
          <img src="${project.image}" alt="${project.imageAlt}" />
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span class="project-category">${project.categoryLabel}</span>
            <span>${project.year}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <p class="project-highlight">${project.highlight}</p>
          <div class="project-footer">
            <span class="project-stack">${project.stack.join(" · ")}</span>
            <span class="project-action">
              Case study
              <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function initProjectFilters() {
  const tabs = document.querySelectorAll("#project-filters .filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderProjects(tab.dataset.filter);
    });
  });
  renderProjects("all");
}

function openProjectModal(projectId) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) return;
  const project = PROJECTS[projectIndex];
  activeModalProjectId = projectId;

  const backdrop = document.getElementById("project-modal");
  const body = document.getElementById("project-modal-body");
  if (!backdrop || !body) return;

  const prev = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  body.innerHTML = `
    <div class="modal-media">
      <img src="${project.image}" alt="${project.imageAlt}" />
    </div>
    <div class="modal-content">
      <p class="modal-eyebrow">${project.categoryLabel} &middot; ${project.year}</p>
      <h2 class="modal-title" id="modal-project-title">${project.title}</h2>
      <p class="modal-overview">${project.overview}</p>

      <div class="modal-block">
        <p class="modal-block-title">Architecture &amp; Flow</p>
        <div class="pipeline-row">
          ${project.pipeline
            .map(
              (step, idx) =>
                `<span class="pipeline-node">${
                  idx > 0
                    ? '<span class="pipeline-arrow" aria-hidden="true">&rarr;</span>'
                    : ""
                }<span class="pipeline-step">${step}</span></span>`
            )
            .join("")}
        </div>
      </div>

      <div class="modal-block">
        <p class="modal-block-title">Key Contributions</p>
        <ul class="modal-highlights">
          ${project.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-block">
        <p class="modal-block-title">Technologies &amp; Outcome</p>
        <div class="skill-items">
          ${project.stack.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          <span class="skill-tag" style="border-color: var(--terracotta); color: var(--terracotta);">${project.highlight}</span>
        </div>
      </div>

      <div class="modal-nav">
        <button type="button" class="btn btn--quiet" id="modal-prev-btn">
          &larr; ${prev.title}
        </button>
        <button type="button" class="btn btn--quiet" id="modal-next-btn">
          ${next.title} &rarr;
        </button>
      </div>
    </div>
  `;

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  document.getElementById("modal-prev-btn")?.addEventListener("click", () => {
    openProjectModal(prev.id);
  });
  document.getElementById("modal-next-btn")?.addEventListener("click", () => {
    openProjectModal(next.id);
  });
  document.getElementById("modal-close-btn")?.focus();
}

function closeProjectModal() {
  const backdrop = document.getElementById("project-modal");
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModalProjectId = null;
}

/* ==========================================================================
   Skills Table & Filtering
   ========================================================================== */

function renderSkills(filter = "all") {
  const table = document.getElementById("skills-table");
  if (!table) return;

  const groups = {
    all: () => SKILLS,
    code: () => SKILLS.filter((s) => ["programming", "core"].includes(s.id)),
    web: () => SKILLS.filter((s) => ["web", "backend"].includes(s.id)),
    data: () => SKILLS.filter((s) => ["tools", "other"].includes(s.id)),
  };

  const rows = (groups[filter] || groups.all)();
  table.innerHTML = rows
    .map(
      (row) => `
      <div class="skill-row">
        <div class="skill-group">
          ${row.group}
          <span class="skill-group-note">${row.note}</span>
        </div>
        <div class="skill-items">
          ${row.items.map((item) => `<span class="skill-tag">${item}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function initSkillFilters() {
  const tabs = document.querySelectorAll("#skill-filters .filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderSkills(tab.dataset.filter);
    });
  });
  renderSkills("all");
}

/* ==========================================================================
   Contact Controls, Social Links Editor & Message Composer
   ========================================================================== */

function syncSocialLinks() {
  const links = getCustomLinks();
  const githubBtn = document.getElementById("link-github");
  const linkedinBtn = document.getElementById("link-linkedin");

  [
    { el: githubBtn, url: links.github, label: "GitHub" },
    { el: linkedinBtn, url: links.linkedin, label: "LinkedIn" },
  ].forEach(({ el, url, label }) => {
    if (!el) return;
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.dataset.configured = "true";
    } else {
      el.href = "#contact";
      el.removeAttribute("target");
      el.removeAttribute("rel");
      el.dataset.configured = "false";
    }
    el.setAttribute("aria-label", url ? `${label} profile` : `Set ${label} profile URL`);
  });
}

function initLinksEditor() {
  const backdrop = document.getElementById("links-modal");
  const openBtn = document.getElementById("edit-links-btn");
  const closeBtn = document.getElementById("links-modal-close");
  const form = document.getElementById("links-form");
  const githubInput = document.getElementById("input-github-url");
  const linkedinInput = document.getElementById("input-linkedin-url");

  function openEditor() {
    const links = getCustomLinks();
    if (githubInput) githubInput.value = links.github;
    if (linkedinInput) linkedinInput.value = links.linkedin;
    backdrop?.classList.add("is-open");
    backdrop?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    githubInput?.focus();
  }

  function closeEditor() {
    backdrop?.classList.remove("is-open");
    backdrop?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openBtn?.addEventListener("click", openEditor);
  closeBtn?.addEventListener("click", closeEditor);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeEditor();
  });

  ["link-github", "link-linkedin"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      const el = e.currentTarget;
      if (el.dataset.configured !== "true") {
        e.preventDefault();
        openEditor();
        showToast("Add your profile URL to activate this link");
      }
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const github = (githubInput?.value || "").trim();
    const linkedin = (linkedinInput?.value || "").trim();

    if (github && !/^https?:\/\//i.test(github)) {
      showToast("GitHub URL should start with https://");
      return;
    }
    if (linkedin && !/^https?:\/\//i.test(linkedin)) {
      showToast("LinkedIn URL should start with https://");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEYS.links, JSON.stringify({ github, linkedin }));
    } catch {
      // Ignore storage errors
    }
    syncSocialLinks();
    closeEditor();
    showToast("Profile links updated for this browser");
  });

  syncSocialLinks();
}

function initContact() {
  document.getElementById("copy-email-btn")?.addEventListener("click", () => {
    copyText(PORTFOLIO_CONFIG.email, "Email address");
  });
  document.getElementById("copy-phone-btn")?.addEventListener("click", () => {
    copyText(PORTFOLIO_CONFIG.phone, "Phone number");
  });
  document.getElementById("print-resume-btn")?.addEventListener("click", () => {
    window.print();
  });

  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("form-status");
  const copyDraftBtn = document.getElementById("copy-draft-btn");

  function buildDraft() {
    const name = (document.getElementById("inquiry-name")?.value || "").trim();
    const email = (document.getElementById("inquiry-email")?.value || "").trim();
    const message = (document.getElementById("inquiry-message")?.value || "").trim();
    const subject = name
      ? `Portfolio Inquiry from ${name}`
      : "Portfolio Inquiry — M. Leela";
    const body = [
      message || "Hi Leela, I'd love to connect about an opportunity.",
      "",
      name ? `Best regards,\n${name}` : "Best regards,",
      email ? `Reply to: ${email}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return { name, email, message, subject, body };
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const draft = buildDraft();
    if (!draft.name || !draft.message) {
      if (status) {
        status.style.color = "var(--terracotta)";
        status.textContent = "Please include your name and a short message.";
      }
      return;
    }
    const mailto = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent(
      draft.subject
    )}&body=${encodeURIComponent(draft.body)}`;
    window.location.href = mailto;
    if (status) {
      status.style.color = "var(--sage)";
      status.textContent = "Opening your email app with this drafted message.";
    }
    showToast("Email draft opened");
  });

  copyDraftBtn?.addEventListener("click", () => {
    const draft = buildDraft();
    copyText(`To: ${PORTFOLIO_CONFIG.email}\nSubject: ${draft.subject}\n\n${draft.body}`, "Message draft");
  });
}

/* ==========================================================================
   Scroll Reveal & Keyboard Accessibility
   ========================================================================== */

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

function initModalsKeyboard() {
  const projectModal = document.getElementById("project-modal");
  const linksModal = document.getElementById("links-modal");

  document.getElementById("modal-close-btn")?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (projectModal?.classList.contains("is-open")) closeProjectModal();
      if (linksModal?.classList.contains("is-open")) {
        linksModal.classList.remove("is-open");
        linksModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    }
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initProjectFilters();
  initSkillFilters();
  initLinksEditor();
  initContact();
  initModalsKeyboard();
  initReveal();
});
