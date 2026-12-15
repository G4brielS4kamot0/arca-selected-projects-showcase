const projects = [
  { id: "espaco-oriente", name: "Espaço Oriente", category: "Institutional Website", filter: "institutional", description: "Event venue website presenting spaces, services and direct contact paths.", url: "https://espacooriente.com.br/", preview: true },
  { id: "dicas-de-tarot", name: "Dicas de Tarot", category: "Digital Experience", filter: "digital", description: "Editorial consultation experience focused on clarity, trust and responsible guidance.", url: "https://dicasdetarot.com.br/", preview: true },
  { id: "decorvid", name: "Decorvid", category: "Institutional Website", filter: "institutional", description: "Corporate product catalogue for architectural glass and mirror solutions.", url: "https://www.decorvid.com.br/", preview: true, assetVersion: "20261215" },
  { id: "dm-marmores", name: "DM Mármores", category: "Institutional Website", filter: "institutional", description: "Material-led presentation of marble, granite and tailored stone applications.", url: "https://dmmarmores.com.br/", preview: true },
  { id: "cavent-engenharia", name: "Cavent Engenharia", category: "Institutional Website", filter: "institutional", description: "Engineering services website structured around technical precision and intelligent infrastructure.", url: "https://caventengenharia.com.br/", preview: true },
  { id: "hispace", name: "Hi.Space", category: "Digital Experience", filter: "digital", description: "Immersive presentation of premium residential automation and integrated environments.", url: "https://www.hispace.com.br/", preview: true },
  { id: "atmos", name: "Atmos", category: "Institutional Website", filter: "institutional", description: "Architecture-led showcase for technology-driven residential environments.", url: "https://www.atmos.cloud/", preview: true },
  { id: "bangalo-decoracao", name: "Bangalô Decoração", category: "Commerce", filter: "commerce", description: "Retail and interior design experience with an editorial, image-led presentation.", url: "https://bangalodecoracao.com.br/", preview: true },
  { id: "agencia-eleve", name: "Eleve Marketing", category: "Institutional Website", filter: "institutional", description: "Positioning-focused website for a strategic marketing and content studio.", url: "https://agenciaelevemarketing.com.br/", preview: true },
  { id: "hf-nutricao-esportiva", name: "HF Nutrição Esportiva", category: "E-commerce", filter: "commerce", description: "Online storefront for sports nutrition, apparel and performance products.", url: "https://www.hfnutricaoesportiva.com.br/", preview: true },
  { id: "lucas-bianchi-financas", name: "Lucas Bianchi Finanças", category: "Institutional Website", filter: "institutional", description: "Personal financial planning website focused on clarity, trust and guided decision-making.", url: "https://lucasbianchifinancas.com.br/", preview: true },
  { id: "parque-prado-magnolia", name: "Magnólia", category: "Digital Experience", filter: "digital", description: "Real-estate landing experience presenting the Magnólia residential development.", url: "https://parquepradomagnolia.com.br/", preview: true },
  { id: "clinica-karisma", name: "Clínica Karisma", category: "Institutional Website", filter: "institutional", description: "Healthcare website built around clarity, trust and a refined visual experience.", url: "https://clinicakarisma.com.br/", preview: true }
];

const externalIcon = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
const arrowIcon = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg>`;
const projectList = document.querySelector("[data-project-list]");
const dialog = document.querySelector("[data-dialog]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function assetPath(viewport, project) {
  const version = project.assetVersion ? `?v=${project.assetVersion}` : "";
  return `assets/screenshots/${viewport}/${project.id}.webp${version}`;
}
function desktopPath(project) { return assetPath("desktop", project); }
function mobilePath(project) { return assetPath("mobile", project); }

function renderProjects() {
  projectList.innerHTML = projects.map((project) => `
    <article class="project-card reveal" data-category="${project.filter}" data-project="${project.id}">
      ${project.preview ? `
        <button class="project-shot" type="button" data-open-project="${project.id}" aria-label="View ${project.name} showcase">
          <img src="${desktopPath(project)}" alt="${project.name} website homepage" width="1440" height="900" loading="lazy" decoding="async">
        </button>` : `
        <div class="project-shot is-unavailable" role="img" aria-label="Preview pending for ${project.name}">
          <span>Visual preview pending</span>
        </div>`}
      <div class="project-meta">
        <span class="project-category">${project.category}</span>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="project-links">
          ${project.preview ? `<button type="button" data-open-project="${project.id}">View showcase ${arrowIcon}</button>` : ""}
          <a href="${project.url}" target="_blank" rel="noopener noreferrer">View live site ${externalIcon}</a>
        </div>
      </div>
    </article>
  `).join("");
}

function openProject(id) {
  const project = projects.find((entry) => entry.id === id);
  if (!project || !project.preview) return;
  dialog.querySelector("[data-dialog-category]").textContent = project.category;
  dialog.querySelector("[data-dialog-title]").textContent = project.name;
  dialog.querySelector("[data-dialog-description]").textContent = project.description;
  const link = dialog.querySelector("[data-dialog-link]");
  link.href = project.url;
  const desktop = dialog.querySelector("[data-dialog-desktop]");
  const mobile = dialog.querySelector("[data-dialog-mobile]");
  desktop.src = desktopPath(project);
  desktop.alt = `${project.name} desktop website preview`;
  mobile.src = mobilePath(project);
  mobile.alt = `${project.name} mobile website preview`;
  dialog.showModal();
  document.body.style.overflow = "hidden";
}

function closeDialog() {
  dialog.close();
  document.body.style.overflow = "";
}

renderProjects();

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-open-project]");
  if (opener) openProject(opener.dataset.openProject);
  if (event.target.closest("[data-close-dialog]")) closeDialog();
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("cancel", () => { document.body.style.overflow = ""; });

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectList.querySelectorAll("[data-category]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const menuButton = document.querySelector("[data-menu]");
const nav = document.querySelector("#site-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});
nav.addEventListener("click", (event) => {
  if (!event.target.matches("a")) return;
  menuButton.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
});

if (reducedMotion) {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}
