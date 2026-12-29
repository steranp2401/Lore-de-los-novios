const SUPABASE_URL = "https://sdmlcxqlrywncxtezjsn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vVuqmA40xDlawc6AhCT1TQ_yZ-j2wz7";
const COUPLE_AVATAR_STORAGE_KEY = "bitacora_couple_avatar_url";
const BOOK_OPEN_KEY = "bitacora_book_opened";
const DIABLO4_STORAGE_KEY = "grimorio_diablo4_v1";

const db =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
window.db = db;

const BOOK_PAGES = [
  {
    chapter: "Capítulo I · Legado y Lore",
    title: "Los Sims",
    description:
      "La Profecía del Primogénito: capítulos, fichas de Sims, árbol genealógico con parejas, animalines y residencias.",
    image: "assets/games/sims.jpg",
    url: "html/sims.html",
    cta: "Abrir bitácora de Los Sims",
    accent: "#2f6f7e",
    glow: "rgba(47, 111, 126, 0.24)",
    badgeBg: "rgba(47, 111, 126, 0.15)",
    paper: "#f5f9fa",
    gradient: "linear-gradient(135deg, #1b434d, #2f6f7e)",
    icon: "💎"
  },
  {
    chapter: "Capítulo II · Isla y Vecinos",
    title: "Animal Crossing",
    description:
      "Vecinos con su foto y especie, además de un tablón de diseños, mapas e ideas para la isla.",
    image: "assets/games/animal-crossing.jpg",
    url: "html/animal-crossing.html",
    cta: "Abrir diario de la isla",
    accent: "#3d7a4a",
    glow: "rgba(61, 122, 74, 0.24)",
    badgeBg: "rgba(61, 122, 74, 0.16)",
    paper: "#f7faf4",
    gradient: "linear-gradient(135deg, #24472c, #4b8255)",
    icon: "🍃"
  },
  {
    chapter: "Capítulo III · Rivellon",
    title: "Divinity: Original Sin 2",
    description:
      "Fichas de personaje con origen, raza, clase, atributos, habilidades de combate, civiles y talentos.",
    image: "assets/games/divinity-os2.jpg",
    url: "html/divinity.html",
    cta: "Abrir crónicas de Rivellon",
    accent: "#b85b35",
    glow: "rgba(184, 91, 53, 0.26)",
    badgeBg: "rgba(184, 91, 53, 0.18)",
    paper: "#fcf6f2",
    gradient: "linear-gradient(135deg, #421b15, #b85b35)",
    icon: "⚔️"
  },
  {
    chapter: "Capítulo IV · Thedas",
    title: "Dragon Age: Inquisition",
    description:
      "Informes de la Inquisición, romances, fortalezas y decisiones del Consejo.",
    image: "assets/games/dragon-age.jpg",
    url: "html/dragon-age.html",
    cta: "Abrir archivos de Thedas",
    accent: "#8e263d",
    glow: "rgba(142, 38, 61, 0.26)",
    badgeBg: "rgba(142, 38, 61, 0.18)",
    paper: "#fbf4f6",
    gradient: "linear-gradient(135deg, #36121b, #8e263d)",
    icon: "🐉"
  },
  {
    chapter: "Capítulo V · Tamriel Norte",
    title: "Skyrim",
    description:
      "Builds del Sangre de Dragón: raza, piedra guardián, habilidades, gritos, facciones y hogar.",
    image: "assets/games/skyrim.jpg",
    url: "html/skyrim.html",
    cta: "Abrir cantos de Skyrim",
    accent: "#35638a",
    glow: "rgba(53, 99, 138, 0.25)",
    badgeBg: "rgba(53, 99, 138, 0.16)",
    paper: "#f4f7fa",
    gradient: "linear-gradient(135deg, #1a3045, #35638a)",
    icon: "🏔️"
  },
  {
    chapter: "Capítulo VI · Cyrodiil",
    title: "Oblivion",
    description:
      "Builds imperiales: raza, signo de nacimiento, especialización, atributos y habilidades principales.",
    image: "assets/games/oblivion.jpg",
    url: "html/oblivion.html",
    cta: "Abrir memorias de Cyrodiil",
    accent: "#9c6b1f",
    glow: "rgba(156, 107, 31, 0.25)",
    badgeBg: "rgba(156, 107, 31, 0.16)",
    paper: "#fcf9f0",
    gradient: "linear-gradient(135deg, #4a320d, #9c6b1f)",
    icon: "🏛️"
  },
  {
    chapter: "Capítulo VII · Saga Tales of",
    title: "Tales of",
    description:
      "Elige tu juego de la saga, añade sus personajes y forma tu equipo de 4 integrantes.",
    image: "assets/games/tale-of.jpg",
    url: "html/tales-of.html",
    cta: "Abrir tomo Tales of",
    accent: "#634582",
    glow: "rgba(99, 69, 130, 0.25)",
    badgeBg: "rgba(99, 69, 130, 0.16)",
    paper: "#f8f5fb",
    gradient: "linear-gradient(135deg, #2d1f3d, #634582)",
    icon: "📜"
  },
  {
    chapter: "Capítulo VIII · Santuario",
    title: "Diablo IV",
    description:
      "Personajes, clases, aspectos, glifos y crónicas de temporada de la pareja en Santuario.",
    image: "assets/games/diablo4.jpg",
    url: "html/diablo4.html",
    cta: "Abrir códice de Santuario",
    accent: "#8f1d18",
    glow: "rgba(143, 29, 24, 0.28)",
    badgeBg: "rgba(143, 29, 24, 0.16)",
    paper: "#fbf5ee",
    gradient: "linear-gradient(135deg, #4b1513, #8f1d18)",
    icon: "🔥"
  }
];

let currentBookPage = 0;
let isTurningPage = false;

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function mountAmbientLeaves() {
  const layer = document.getElementById("ambientLayer");
  if (!layer || layer.childElementCount > 0) return;
  const glyphs = ["🍃", "🍂", "✦", "🌿"];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("span");
    el.className = "leaf-particle";
    el.textContent = glyphs[i % glyphs.length];
    el.style.left = `${(i * 8.5) % 98}%`;
    el.style.animationDuration = `${11 + (i % 6) * 2.5}s`;
    el.style.animationDelay = `${-(i * 1.7)}s`;
    layer.appendChild(el);
  }
}

function getCoupleAvatarUrl() {
  try {
    return localStorage.getItem(COUPLE_AVATAR_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function renderCoupleAvatarContent() {
  const url = getCoupleAvatarUrl();
  if (url) {
    return `<img src="${esc(url)}" alt="Foto de pareja" onerror="this.remove(); this.parentElement.textContent='💑';">`;
  }
  return "💑";
}

function mountFixedHeader() {
  if (!document.body.classList.contains("has-fixed-header") || document.getElementById("siteHeader")) return;
  const base = document.body.dataset.base || "./";
  const isHome = document.body.classList.contains("hub-page");

  const header = document.createElement("header");
  header.id = "siteHeader";
  header.className = "site-header";
  header.innerHTML = `
    <a class="site-brand" href="${base}index.html">✦ Registro de jueguitos</a>
    <div class="header-couple-slot">
      <button type="button" class="couple-avatar-btn" id="coupleAvatarBtn" title="Cambiar foto de pareja">${renderCoupleAvatarContent()}</button>
      <nav class="site-nav"><a href="${base}index.html" class="${isHome ? "active" : ""}">Inicio</a></nav>
    </div>
  `;
  document.body.prepend(header);

  document.getElementById("coupleAvatarBtn")?.addEventListener("click", () => {
    const current = getCoupleAvatarUrl();
    const nextUrl = prompt("URL de vuestra foto para el círculo del header (vacío para quitarla):", current);
    if (nextUrl === null) return;
    try {
      if (nextUrl.trim()) localStorage.setItem(COUPLE_AVATAR_STORAGE_KEY, nextUrl.trim());
      else localStorage.removeItem(COUPLE_AVATAR_STORAGE_KEY);
    } catch {}
    document.getElementById("coupleAvatarBtn").innerHTML = renderCoupleAvatarContent();
  });
}

function mountEpicFooter() {
  if (document.getElementById("epicFooter")) return;
  const footer = document.createElement("footer");
  footer.id = "epicFooter";
  footer.className = "epic-footer";
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-cast" aria-label="Emblemas de mundos">
        <span class="cast-badge" title="Los Sims">💎</span>
        <span class="cast-badge" title="Animal Crossing">🍃</span>
        <span class="cast-badge" title="Divinity: Original Sin 2">⚔️</span>
        <span class="cast-badge" title="Dragon Age: Inquisition">🐉</span>
        <span class="cast-badge" title="Skyrim">🏔️</span>
        <span class="cast-badge" title="Oblivion">🏛️</span>
        <span class="cast-badge" title="Tales of">📜</span>
        <span class="cast-badge" title="Diablo IV">🔥</span>
      </div>
      <p class="footer-copy">Registro de jueguitos · El grimorio de los novios</p>
    </div>
  `;
  document.body.appendChild(footer);
}

/* ===========================
   GRIMORIO (index.html)
=========================== */
function applyBookTheme(item) {
  const root = document.documentElement;
  root.style.setProperty("--theme-accent", item.accent);
  root.style.setProperty("--theme-glow", item.glow);
  root.style.setProperty("--theme-badge-bg", item.badgeBg);
  root.style.setProperty("--theme-paper", item.paper);
}

function renderBookPageContent(index) {
  const leftEl = document.getElementById("leftPage");
  const rightEl = document.getElementById("rightPage");
  const dotsEl = document.getElementById("bookDots");
  if (!leftEl || !rightEl) return;

  const item = BOOK_PAGES[index] || BOOK_PAGES[0];
  applyBookTheme(item);

  const prevHint = index === 0 ? "" : `<span class="page-turn-hint">‹ Toca para retroceder</span>`;
  leftEl.innerHTML = `
    <div class="book-cover-box">
      <img src="${item.image}" alt="${esc(item.title)}" onerror="this.outerHTML='<div class=\\'book-cover-art\\' style=\\'background:${item.gradient}\\'><span>${item.icon}</span><span>${esc(item.title)}</span></div>';" />
    </div>
    ${prevHint}
  `;

  rightEl.innerHTML = `
    <span class="book-chapter-tag">${esc(item.chapter)}</span>
    <h3>${esc(item.title)}</h3>
    <p>${esc(item.description)}</p>
    <a class="book-open-btn" href="${item.url}">${esc(item.cta)} <span>→</span></a>
    <span class="page-turn-hint">Toca para pasar ›</span>
  `;

  if (dotsEl) {
    dotsEl.innerHTML = BOOK_PAGES.map(
      (p, i) =>
        `<button type="button" class="book-dot ${i === index ? "active" : ""}" aria-label="${esc(p.title)}" onclick="turnBookTo(${i}, '${i >= index ? "forward" : "backward"}')"></button>`
    ).join("");
  }
}

function setBookOpened(opened) {
  const closedWrap = document.getElementById("bookClosedWrap");
  const openWrap = document.getElementById("bookOpenWrap");
  closedWrap?.classList.toggle("is-hidden", opened);
  openWrap?.classList.toggle("is-hidden", !opened);
  try {
    sessionStorage.setItem(BOOK_OPEN_KEY, opened ? "1" : "0");
  } catch {}
  if (opened) renderBookPageContent(currentBookPage);
}

window.turnBookTo = function (targetIndex, direction = "forward") {
  if (isTurningPage) return;
  const total = BOOK_PAGES.length;
  const normalized = ((targetIndex % total) + total) % total;
  if (normalized === currentBookPage) return;

  const sheet = document.getElementById("flipSheet");
  isTurningPage = true;
  if (sheet) {
    sheet.classList.remove("turn-forward", "turn-backward");
    void sheet.offsetWidth;
    sheet.classList.add(direction === "backward" ? "turn-backward" : "turn-forward");
  }
  setTimeout(() => {
    currentBookPage = normalized;
    renderBookPageContent(currentBookPage);
  }, 260);
  setTimeout(() => {
    sheet?.classList.remove("turn-forward", "turn-backward");
    isTurningPage = false;
  }, 660);
};

function initStorybookHub() {
  const wasOpened = (() => {
    try {
      return sessionStorage.getItem(BOOK_OPEN_KEY) === "1";
    } catch {
      return false;
    }
  })();
  setBookOpened(wasOpened);

  document.getElementById("openBookBtn")?.addEventListener("click", () => setBookOpened(true));
  document.getElementById("closeBookBtn")?.addEventListener("click", () => setBookOpened(false));

  document.getElementById("leftPage")?.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    window.turnBookTo(currentBookPage - 1, "backward");
  });
  document.getElementById("rightPage")?.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    window.turnBookTo(currentBookPage + 1, "forward");
  });

  const openWrap = document.getElementById("bookOpenWrap");
  if (openWrap && !document.getElementById("mobileBookNav")) {
    const nav = document.createElement("div");
    nav.id = "mobileBookNav";
    nav.className = "mobile-book-nav";
    nav.innerHTML = `
      <button type="button" id="mobilePrevPage">‹ Anterior</button>
      <button type="button" id="mobileNextPage">Siguiente ›</button>
    `;
    openWrap.appendChild(nav);
    document.getElementById("mobilePrevPage")?.addEventListener("click", () => {
      window.turnBookTo(currentBookPage - 1, "backward");
    });
    document.getElementById("mobileNextPage")?.addEventListener("click", () => {
      window.turnBookTo(currentBookPage + 1, "forward");
    });
  }
}

/* ===========================
   ANIMAL CROSSING
   Tablas: ac_villagers, ac_designs
=========================== */
async function initAnimalCrossing() {
  if (!db) return;
  let villagers = [];
  let designs = [];
  let activeTab = "villagers";
  let query = "";

  const grid = document.getElementById("acGrid");
  const statV = document.getElementById("statVillagers");
  const statD = document.getElementById("statDesigns");
  const searchEl = document.getElementById("acSearch");

  async function refresh() {
    const [vRes, dRes] = await Promise.all([
      db.from("ac_villagers").select("*").order("id", { ascending: false }),
      db.from("ac_designs").select("*").order("id", { ascending: false })
    ]);
    villagers = vRes.data || [];
    designs = dRes.data || [];
    if (statV) statV.textContent = villagers.length;
    if (statD) statD.textContent = designs.length;
    render();
  }

  function render() {
    if (!grid) return;
    const q = query.toLowerCase().trim();
    if (activeTab === "villagers") {
      const list = villagers.filter(
        (v) =>
          !q ||
          (v.name || "").toLowerCase().includes(q) ||
          (v.species || "").toLowerCase().includes(q) ||
          (v.personality || "").toLowerCase().includes(q)
      );
      grid.className = "portrait-panel";
      grid.innerHTML = list.length
        ? `<div class="portrait-grid">${list
            .map(
              (v) => `
          <div class="portrait-card">
            <button class="delete-btn" data-del-type="ac_villagers" data-id="${v.id}" title="Eliminar">✕</button>
            <div class="portrait-avatar">
              ${v.image_url ? `<img src="${esc(v.image_url)}" alt="${esc(v.name)}">` : "🐾"}
            </div>
            <div class="portrait-name">${esc(v.name)}</div>
            ${v.species || v.personality ? `<div class="portrait-sub">${esc(v.species)}${v.personality ? " · " + esc(v.personality) : ""}</div>` : ""}
          </div>`
            )
            .join("")}</div>`
        : `<p style="text-align:center;color:var(--ink-muted);">Sin vecinos aún. Pulsa «+ Añadir vecino».</p>`;
    } else {
      const list = designs.filter(
        (d) =>
          !q ||
          (d.title || "").toLowerCase().includes(q) ||
          (d.design_type || "").toLowerCase().includes(q) ||
          (d.code || "").toLowerCase().includes(q)
      );
      grid.className = "cards-grid";
      grid.innerHTML = list.length
        ? list
            .map(
              (d) => `
          <div class="info-card">
            <button class="delete-btn" data-del-type="ac_designs" data-id="${d.id}" title="Eliminar">✕</button>
            ${d.image_url ? `<img src="${esc(d.image_url)}" alt="${esc(d.title)}" style="width:100%;height:190px;object-fit:cover;border-radius:12px;">` : ""}
            <h3>🗺️ ${esc(d.title)}</h3>
            <div style="color:var(--theme-accent);font-size:0.8rem;font-weight:700;">${esc(d.design_type)}${d.code ? " · " + esc(d.code) : ""}</div>
            ${d.notes ? `<p style="font-size:0.86rem;">${esc(d.notes)}</p>` : ""}
          </div>`
            )
            .join("")
        : `<div class="info-card"><h3>Sin diseños aún</h3><p>Pulsa «+ Añadir diseño / mapa» para guardar tus ideas.</p></div>`;
    }

    grid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este registro?")) return;
        await db.from(btn.dataset.delType).delete().eq("id", btn.dataset.id);
        refresh();
      });
    });
  }

  document.querySelectorAll("[data-ac-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ac-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.acTab;
      render();
    });
  });

  searchEl?.addEventListener("input", () => {
    query = searchEl.value || "";
    render();
  });

  document.getElementById("openVillagerModalBtn")?.addEventListener("click", () => {
    document.getElementById("villagerModal").style.display = "flex";
  });
  document.getElementById("closeVillagerModalBtn")?.addEventListener("click", () => {
    document.getElementById("villagerModal").style.display = "none";
  });
  document.getElementById("villagerForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await db.from("ac_villagers").insert([
      {
        name: document.getElementById("vName").value.trim(),
        image_url: document.getElementById("vImage").value.trim(),
        species: document.getElementById("vSpecies").value.trim(),
        personality: document.getElementById("vPersonality").value.trim(),
        notes: document.getElementById("vNotes").value.trim()
      }
    ]);
    if (error) return alert(error.message);
    e.target.reset();
    document.getElementById("villagerModal").style.display = "none";
    activeTab = "villagers";
    refresh();
  });

  document.getElementById("openDesignModalBtn")?.addEventListener("click", () => {
    document.getElementById("designModal").style.display = "flex";
  });
  document.getElementById("closeDesignModalBtn")?.addEventListener("click", () => {
    document.getElementById("designModal").style.display = "none";
  });
  document.getElementById("designForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await db.from("ac_designs").insert([
      {
        title: document.getElementById("dTitle").value.trim(),
        image_url: document.getElementById("dImage").value.trim(),
        design_type: document.getElementById("dType").value,
        code: document.getElementById("dCode").value.trim(),
        notes: document.getElementById("dNotes").value.trim()
      }
    ]);
    if (error) return alert(error.message);
    e.target.reset();
    document.getElementById("designModal").style.display = "none";
    activeTab = "designs";
    refresh();
  });

  await refresh();
}

/* ===========================
   DIVINITY: ORIGINAL SIN 2
   Tabla: divinity_characters
=========================== */
async function initDivinity() {
  if (!db) return;
  let list = [];
  let query = "";
  const grid = document.getElementById("divinityGrid");
  const stat = document.getElementById("statDivinity");

  async function refresh() {
    const { data } = await db.from("divinity_characters").select("*").order("id", { ascending: false });
    list = data || [];
    if (stat) stat.textContent = list.length;
    render();
  }

  function render() {
    if (!grid) return;
    const q = query.toLowerCase().trim();
    const filtered = list.filter(
      (c) =>
        !q ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.race || "").toLowerCase().includes(q) ||
        (c.class_preset || "").toLowerCase().includes(q) ||
        (c.tags || "").toLowerCase().includes(q)
    );
    grid.innerHTML = filtered.length
      ? filtered
          .map(
            (c) => `
        <div class="info-card">
          <button class="delete-btn" data-id="${c.id}" title="Eliminar">✕</button>
          ${c.image_url ? `<img src="${esc(c.image_url)}" alt="${esc(c.name)}" style="width:100%;height:190px;object-fit:cover;border-radius:10px;">` : ""}
          <h3>⚔️ ${esc(c.name)}</h3>
          <div style="color:var(--theme-accent);font-size:0.8rem;font-weight:700;">${esc(c.origin)} · ${esc(c.race)} · ${esc(c.class_preset)}</div>
          ${c.attributes ? `<p style="font-size:0.82rem;"><strong>Atributos:</strong> ${esc(c.attributes)}</p>` : ""}
          ${c.combat_abilities ? `<p style="font-size:0.82rem;"><strong>Combate:</strong> ${esc(c.combat_abilities)}</p>` : ""}
          ${c.civil_abilities ? `<p style="font-size:0.82rem;"><strong>Civiles:</strong> ${esc(c.civil_abilities)}</p>` : ""}
          ${c.talents ? `<p style="font-size:0.82rem;"><strong>Talentos:</strong> ${esc(c.talents)}</p>` : ""}
          ${c.tags ? `<div style="font-size:0.75rem;color:var(--ink-muted);">🏷️ ${esc(c.tags)}</div>` : ""}
          ${c.description ? `<p style="font-size:0.85rem;margin-top:4px;">${esc(c.description)}</p>` : ""}
        </div>`
          )
          .join("")
      : `<div class="info-card"><h3>Sin personajes aún</h3><p>Añade tu primer personaje de Rivellon.</p></div>`;

    grid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este personaje?")) return;
        await db.from("divinity_characters").delete().eq("id", btn.dataset.id);
        refresh();
      });
    });
  }

  document.getElementById("divSearch")?.addEventListener("input", (e) => {
    query = e.target.value || "";
    render();
  });
  document.getElementById("openDivModalBtn")?.addEventListener("click", () => {
    document.getElementById("divModal").style.display = "flex";
  });
  document.getElementById("closeDivModalBtn")?.addEventListener("click", () => {
    document.getElementById("divModal").style.display = "none";
  });
  document.getElementById("divForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await db.from("divinity_characters").insert([
      {
        name: document.getElementById("divName").value.trim(),
        image_url: document.getElementById("divImage").value.trim(),
        origin: document.getElementById("divOrigin").value.trim(),
        race: document.getElementById("divRace").value.trim(),
        class_preset: document.getElementById("divClass").value.trim(),
        attributes: document.getElementById("divAttributes").value.trim(),
        combat_abilities: document.getElementById("divCombat").value.trim(),
        civil_abilities: document.getElementById("divCivil").value.trim(),
        talents: document.getElementById("divTalents").value.trim(),
        tags: document.getElementById("divTags").value.trim(),
        description: document.getElementById("divDesc").value.trim()
      }
    ]);
    if (error) return alert(error.message);
    e.target.reset();
    document.getElementById("divModal").style.display = "none";
    refresh();
  });

  await refresh();
}

/* ===========================
   OBLIVION
   Tabla: oblivion_characters
=========================== */
async function initOblivion() {
  if (!db) return;
  let list = [];
  let query = "";
  const grid = document.getElementById("oblivionGrid");
  const stat = document.getElementById("statOblivion");

  async function refresh() {
    const { data } = await db.from("oblivion_characters").select("*").order("id", { ascending: false });
    list = data || [];
    if (stat) stat.textContent = list.length;
    render();
  }

  function render() {
    if (!grid) return;
    const q = query.toLowerCase().trim();
    const filtered = list.filter(
      (c) =>
        !q ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.race || "").toLowerCase().includes(q) ||
        (c.class_name || "").toLowerCase().includes(q)
    );
    grid.innerHTML = filtered.length
      ? filtered
          .map(
            (c) => `
        <div class="info-card">
          <button class="delete-btn" data-id="${c.id}" title="Eliminar">✕</button>
          ${c.image_url ? `<img src="${esc(c.image_url)}" alt="${esc(c.name)}" style="width:100%;height:190px;object-fit:cover;border-radius:10px;">` : ""}
          <h3>🏛️ ${esc(c.name)}</h3>
          <div style="color:var(--theme-accent);font-size:0.8rem;font-weight:700;">${esc(c.race)} · ${esc(c.class_name)} · ${esc(c.birthsign)}</div>
          ${c.specialization ? `<p style="font-size:0.82rem;"><strong>Especialización:</strong> ${esc(c.specialization)}</p>` : ""}
          ${c.favored_attributes ? `<p style="font-size:0.82rem;"><strong>Atributos favoritos:</strong> ${esc(c.favored_attributes)}</p>` : ""}
          ${c.major_skills ? `<p style="font-size:0.82rem;"><strong>Habilidades principales:</strong> ${esc(c.major_skills)}</p>` : ""}
          ${c.guild_faction ? `<p style="font-size:0.82rem;"><strong>Gremios:</strong> ${esc(c.guild_faction)}</p>` : ""}
          ${c.description ? `<p style="font-size:0.85rem;margin-top:4px;">${esc(c.description)}</p>` : ""}
        </div>`
          )
          .join("")
      : `<div class="info-card"><h3>Sin personajes aún</h3><p>Añade tu build de Cyrodiil.</p></div>`;

    grid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este personaje?")) return;
        await db.from("oblivion_characters").delete().eq("id", btn.dataset.id);
        refresh();
      });
    });
  }

  document.getElementById("obSearch")?.addEventListener("input", (e) => {
    query = e.target.value || "";
    render();
  });
  document.getElementById("openObModalBtn")?.addEventListener("click", () => {
    document.getElementById("obModal").style.display = "flex";
  });
  document.getElementById("closeObModalBtn")?.addEventListener("click", () => {
    document.getElementById("obModal").style.display = "none";
  });
  document.getElementById("obForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await db.from("oblivion_characters").insert([
      {
        name: document.getElementById("obName").value.trim(),
        image_url: document.getElementById("obImage").value.trim(),
        race: document.getElementById("obRace").value.trim(),
        birthsign: document.getElementById("obBirthsign").value.trim(),
        specialization: document.getElementById("obSpec").value.trim(),
        favored_attributes: document.getElementById("obFavAttr").value.trim(),
        class_name: document.getElementById("obClass").value.trim(),
        major_skills: document.getElementById("obMajorSkills").value.trim(),
        guild_faction: document.getElementById("obGuild").value.trim(),
        description: document.getElementById("obDesc").value.trim()
      }
    ]);
    if (error) return alert(error.message);
    e.target.reset();
    document.getElementById("obModal").style.display = "none";
    refresh();
  });

  await refresh();
}

/* ===========================
   SKYRIM
   Tabla: skyrim_characters
=========================== */
async function initSkyrim() {
  if (!db) return;
  let list = [];
  let query = "";
  const grid = document.getElementById("skyrimGrid");
  const stat = document.getElementById("statSkyrim");

  async function refresh() {
    const { data } = await db.from("skyrim_characters").select("*").order("id", { ascending: false });
    list = data || [];
    if (stat) stat.textContent = list.length;
    render();
  }

  function render() {
    if (!grid) return;
    const q = query.toLowerCase().trim();
    const filtered = list.filter(
      (c) =>
        !q ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.race || "").toLowerCase().includes(q) ||
        (c.playstyle || "").toLowerCase().includes(q)
    );
    grid.innerHTML = filtered.length
      ? filtered
          .map(
            (c) => `
        <div class="info-card">
          <button class="delete-btn" data-id="${c.id}" title="Eliminar">✕</button>
          ${c.image_url ? `<img src="${esc(c.image_url)}" alt="${esc(c.name)}" style="width:100%;height:190px;object-fit:cover;border-radius:10px;">` : ""}
          <h3>🏔️ ${esc(c.name)}</h3>
          <div style="color:var(--theme-accent);font-size:0.8rem;font-weight:700;">${esc(c.race)} · ${esc(c.playstyle)}</div>
          ${c.standing_stone ? `<p style="font-size:0.82rem;"><strong>Piedra Guardián:</strong> ${esc(c.standing_stone)}</p>` : ""}
          ${c.main_skills ? `<p style="font-size:0.82rem;"><strong>Habilidades:</strong> ${esc(c.main_skills)}</p>` : ""}
          ${c.shouts ? `<p style="font-size:0.82rem;"><strong>Gritos:</strong> ${esc(c.shouts)}</p>` : ""}
          ${c.factions ? `<p style="font-size:0.82rem;"><strong>Facciones:</strong> ${esc(c.factions)}</p>` : ""}
          ${c.home_spouse ? `<p style="font-size:0.82rem;"><strong>Hogar / Pareja:</strong> ${esc(c.home_spouse)}</p>` : ""}
          ${c.description ? `<p style="font-size:0.85rem;margin-top:4px;">${esc(c.description)}</p>` : ""}
        </div>`
          )
          .join("")
      : `<div class="info-card"><h3>Sin personajes aún</h3><p>Añade tu Sangre de Dragón.</p></div>`;

    grid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este personaje?")) return;
        await db.from("skyrim_characters").delete().eq("id", btn.dataset.id);
        refresh();
      });
    });
  }

  document.getElementById("skySearch")?.addEventListener("input", (e) => {
    query = e.target.value || "";
    render();
  });
  document.getElementById("openSkyModalBtn")?.addEventListener("click", () => {
    document.getElementById("skyModal").style.display = "flex";
  });
  document.getElementById("closeSkyModalBtn")?.addEventListener("click", () => {
    document.getElementById("skyModal").style.display = "none";
  });
  document.getElementById("skyForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await db.from("skyrim_characters").insert([
      {
        name: document.getElementById("skyName").value.trim(),
        image_url: document.getElementById("skyImage").value.trim(),
        race: document.getElementById("skyRace").value.trim(),
        standing_stone: document.getElementById("skyStone").value.trim(),
        playstyle: document.getElementById("skyPlaystyle").value.trim(),
        main_skills: document.getElementById("skySkills").value.trim(),
        shouts: document.getElementById("skyShouts").value.trim(),
        factions: document.getElementById("skyFactions").value.trim(),
        home_spouse: document.getElementById("skyHome").value.trim(),
        description: document.getElementById("skyDesc").value.trim()
      }
    ]);
    if (error) return alert(error.message);
    e.target.reset();
    document.getElementById("skyModal").style.display = "none";
    refresh();
  });

  await refresh();
}

/* ===========================
   TALES OF (Selector de juego + Equipo de 4)
   Tablas: tales_games, tales_characters
=========================== */
async function initTalesOf() {
  if (!db) return;
  let games = [];
  let characters = [];
  let selectedSlug = "";

  const gamesListEl = document.getElementById("talesGamesList");
  const partyGridEl = document.getElementById("talesPartyGrid");
  const rosterGridEl = document.getElementById("talesRosterGrid");
  const activeTitleEl = document.getElementById("activeTalesTitle");
  const partyCountEl = document.getElementById("talesPartyCount");
  const gameSelectEl = document.getElementById("talesCharGame");

  async function refresh() {
    const [gRes, cRes] = await Promise.all([
      db.from("tales_games").select("*").order("id", { ascending: true }),
      db.from("tales_characters").select("*").order("id", { ascending: true })
    ]);
    games = gRes.data || [];
    characters = cRes.data || [];
    if (!selectedSlug && games.length) selectedSlug = games[0].slug;
    if (selectedSlug && !games.some((g) => g.slug === selectedSlug) && games.length) selectedSlug = games[0].slug;
    render();
  }

  function render() {
    if (gamesListEl) {
      gamesListEl.innerHTML = games.length
        ? games
            .map(
              (g) => `
          <button type="button" class="nav-card ${g.slug === selectedSlug ? "active" : ""}" data-slug="${esc(g.slug)}">
            <div class="card-icon-box">📜</div>
            <h3>${esc(g.title)}</h3>
            <p>${characters.filter((c) => c.game_slug === g.slug).length} personajes</p>
            <div class="card-action-row"><span>Abrir</span><span>→</span></div>
          </button>`
            )
            .join("")
        : `<p style="font-size:0.85rem;color:var(--ink-muted);">Añade tu primer Tales of.</p>`;

      gamesListEl.querySelectorAll("[data-slug]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSlug = btn.dataset.slug;
          render();
        });
      });
    }

    if (gameSelectEl) {
      gameSelectEl.innerHTML = games
        .map(
          (g) =>
            `<option value="${esc(g.slug)}" ${g.slug === selectedSlug ? "selected" : ""}>${esc(g.title)}</option>`
        )
        .join("");
    }

    const activeGame = games.find((g) => g.slug === selectedSlug);
    if (activeTitleEl) activeTitleEl.textContent = activeGame ? activeGame.title : "Selecciona un Tales of";

    const gameChars = characters.filter((c) => c.game_slug === selectedSlug);
    const party = gameChars.filter((c) => c.in_party);
    if (partyCountEl) partyCountEl.textContent = `${party.length} / 4`;

    if (partyGridEl) {
      partyGridEl.className = "portrait-panel";
      partyGridEl.innerHTML = party.length
        ? `<div class="portrait-grid">${party
            .map(
              (c) => `
          <div class="portrait-card">
            <div class="portrait-avatar" style="border-width:3.5px;">
              ${c.image_url ? `<img src="${esc(c.image_url)}" alt="${esc(c.name)}">` : "⭐"}
            </div>
            <div class="portrait-name">${esc(c.name)}</div>
            ${c.role_tag ? `<div class="portrait-sub">${esc(c.role_tag)}</div>` : ""}
            <button type="button" class="mini-btn" data-toggle-id="${c.id}" data-in-party="true">Quitar</button>
          </div>`
            )
            .join("")}</div>`
        : `<p style="text-align:center;color:var(--ink-muted);">Aún no has elegido integrantes para tu equipo.</p>`;
    }

    if (rosterGridEl) {
      rosterGridEl.className = "portrait-panel";
      rosterGridEl.innerHTML = gameChars.length
        ? `<div class="portrait-grid">${gameChars
            .map(
              (c) => `
          <div class="portrait-card">
            <button class="delete-btn" data-del-char="${c.id}" title="Eliminar">✕</button>
            <div class="portrait-avatar">
              ${c.image_url ? `<img src="${esc(c.image_url)}" alt="${esc(c.name)}">` : "📜"}
            </div>
            <div class="portrait-name">${esc(c.name)}</div>
            ${c.role_tag ? `<div class="portrait-sub">${esc(c.role_tag)}</div>` : ""}
            <button type="button" class="mini-btn" data-toggle-id="${c.id}" data-in-party="${c.in_party ? "true" : "false"}">
              ${c.in_party ? "En equipo ✓" : "+ Equipo"}
            </button>
          </div>`
            )
            .join("")}</div>`
        : `<p style="text-align:center;color:var(--ink-muted);">No hay personajes en este juego todavía.</p>`;
    }

    document.querySelectorAll("[data-toggle-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.toggleId;
        const currentlyIn = btn.dataset.inParty === "true";
        if (!currentlyIn && party.length >= 4) {
          alert("Tu equipo ya tiene 4 integrantes. Quita uno antes de añadir otro.");
          return;
        }
        await db.from("tales_characters").update({ in_party: !currentlyIn }).eq("id", id);
        refresh();
      });
    });

    rosterGridEl?.querySelectorAll("[data-del-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este personaje?")) return;
        await db.from("tales_characters").delete().eq("id", btn.dataset.delChar);
        refresh();
      });
    });
  }

  document.getElementById("openTalesGameModalBtn")?.addEventListener("click", () => {
    document.getElementById("talesGameModal").style.display = "flex";
  });
  document.getElementById("closeTalesGameModalBtn")?.addEventListener("click", () => {
    document.getElementById("talesGameModal").style.display = "none";
  });
  document.getElementById("talesGameForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("tGameTitle").value.trim();
    const slug = title
      .toLowerCase()
      .replace(/^tales of\s+/i, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const { error } = await db.from("tales_games").insert([{ slug, title }]);
    if (error) return alert(error.message);
    selectedSlug = slug;
    e.target.reset();
    document.getElementById("talesGameModal").style.display = "none";
    refresh();
  });

  document.getElementById("openTalesCharModalBtn")?.addEventListener("click", () => {
    document.getElementById("talesCharModal").style.display = "flex";
  });
  document.getElementById("closeTalesCharModalBtn")?.addEventListener("click", () => {
    document.getElementById("talesCharModal").style.display = "none";
  });
  document.getElementById("talesCharForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const game_slug = document.getElementById("talesCharGame").value;
    const { error } = await db.from("tales_characters").insert([
      {
        game_slug,
        name: document.getElementById("tCharName").value.trim(),
        image_url: document.getElementById("tCharImage").value.trim(),
        role_tag: document.getElementById("tCharRole").value.trim(),
        description: document.getElementById("tCharDesc").value.trim(),
        in_party: false
      }
    ]);
    if (error) return alert(error.message);
    selectedSlug = game_slug;
    e.target.reset();
    document.getElementById("talesCharModal").style.display = "none";
    refresh();
  });

  await refresh();
}

/* ===========================
   DIABLO IV
   Respaldo local + tabla opcional: diablo4_entries
=========================== */
async function initDiablo4() {
  const tableName = "diablo4_entries";
  const defaults = {
    roster: [
      { id: "d4-hero-1", title: "Héroe Principal", heroClass: "Nigromante", notes: "Nivel 60 · Invocaciones y huesos" }
    ],
    builds: [
      { id: "d4-build-1", title: "Build de Temporada", heroClass: "Hechicero", notes: "Enfoque elemental y control de masas" }
    ],
    notes: [
      { id: "d4-note-1", title: "Objetivos en dúo", heroClass: "Spiritborn", notes: "Mareas infernales, jefes atormentados y glifos" }
    ]
  };

  let state = (() => {
    try {
      const raw = localStorage.getItem(DIABLO4_STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaults));
      const parsed = JSON.parse(raw);
      return {
        roster: Array.isArray(parsed.roster) ? parsed.roster : [],
        builds: Array.isArray(parsed.builds) ? parsed.builds : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : []
      };
    } catch {
      return JSON.parse(JSON.stringify(defaults));
    }
  })();

  let activeTab = "roster";

  function saveLocal() {
    try {
      localStorage.setItem(DIABLO4_STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function newId() {
    return globalThis.crypto?.randomUUID
      ? crypto.randomUUID()
      : `d4-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function render() {
    const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const classFilter = document.getElementById("classFilter")?.value || "all";

    const matchesRoster = (item) => {
      const textOk = !query || `${item.title} ${item.heroClass} ${item.notes}`.toLowerCase().includes(query);
      const classOk = classFilter === "all" || item.heroClass === classFilter;
      return textOk && classOk;
    };
    const matchesText = (item) => !query || `${item.title} ${item.heroClass} ${item.notes}`.toLowerCase().includes(query);

    const rosterFiltered = state.roster.filter(matchesRoster);
    const buildsFiltered = state.builds.filter(matchesText);
    const notesFiltered = state.notes.filter(matchesText);

    const rosterGrid = document.getElementById("rosterGrid");
    if (rosterGrid) {
      rosterGrid.innerHTML =
        rosterFiltered
          .map(
            (item) => `
          <article class="portrait-card">
            <button class="delete-btn" type="button" data-section="roster" data-id="${esc(item.id)}" aria-label="Eliminar">✕</button>
            <div class="portrait-avatar">⚔️</div>
            <div class="portrait-name">${esc(item.title)}</div>
            <div class="portrait-sub">${esc(item.heroClass)}</div>
            ${item.notes ? `<p style="font-size:0.78rem;color:var(--ink-muted);">${esc(item.notes)}</p>` : ""}
          </article>`
          )
          .join("") || '<p style="grid-column:1/-1;color:var(--ink-muted);">Sin personajes que coincidan.</p>';
    }

    const renderCards = (list, section) =>
      list
        .map(
          (item) => `
        <article class="info-card">
          <button class="delete-btn" type="button" data-section="${section}" data-id="${esc(item.id)}" aria-label="Eliminar">✕</button>
          <span class="book-chapter-tag" style="margin-bottom:0;width:fit-content;">${esc(item.heroClass)}</span>
          <h4 style="font-family:'Fondamento',cursive;font-size:1.1rem;">${esc(item.title)}</h4>
          <p style="font-size:0.88rem;color:var(--ink-muted);white-space:pre-line;">${esc(item.notes)}</p>
        </article>`
        )
        .join("") || '<p style="color:var(--ink-muted);">Aún no hay entradas aquí.</p>';

    const buildsGrid = document.getElementById("buildsGrid");
    const notesGrid = document.getElementById("notesGrid");
    if (buildsGrid) buildsGrid.innerHTML = renderCards(buildsFiltered, "builds");
    if (notesGrid) notesGrid.innerHTML = renderCards(notesFiltered, "notes");

    const total = state.roster.length + state.builds.length + state.notes.length;
    const totalEl = document.getElementById("totalEntriesCount");
    const rosterEl = document.getElementById("rosterCounter");
    const buildsEl = document.getElementById("buildsCounter");
    const notesEl = document.getElementById("notesCounter");
    if (totalEl) totalEl.textContent = total;
    if (rosterEl) rosterEl.textContent = `${state.roster.length} héroes`;
    if (buildsEl) buildsEl.textContent = `${state.builds.length} builds`;
    if (notesEl) notesEl.textContent = `${state.notes.length} notas`;
  }

  document.querySelectorAll(".nav-card[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll(".nav-card[data-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-content").forEach((sec) => sec.classList.toggle("active", sec.id === `tab-${activeTab}`));
    });
  });

  const modal = document.getElementById("entryModal");
  document.getElementById("openCreateModalBtn")?.addEventListener("click", () => {
    const typeSelect = document.getElementById("entryType");
    if (typeSelect) typeSelect.value = activeTab;
    if (modal) modal.style.display = "flex";
  });
  document.getElementById("cancelModalBtn")?.addEventListener("click", () => {
    if (modal) modal.style.display = "none";
  });
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  document.getElementById("entryForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const section = document.getElementById("entryType")?.value || "roster";
    const title = document.getElementById("entryTitle")?.value.trim() || "";
    const heroClass = document.getElementById("entryClass")?.value || "Bárbaro";
    const notes = document.getElementById("entryNotes")?.value.trim() || "";
    if (!title) return;

    const entry = { id: newId(), title, heroClass, notes };
    state[section].unshift(entry);
    saveLocal();
    render();
    e.target.reset();
    if (modal) modal.style.display = "none";

    if (db) {
      try {
        await db.from(tableName).upsert({
          id: entry.id,
          section,
          title: entry.title,
          hero_class: entry.heroClass,
          notes: entry.notes
        });
      } catch {}
    }
  });

  document.addEventListener("click", async (e) => {
    const del = e.target.closest(".delete-btn[data-id]");
    if (!del) return;
    const { section, id } = del.dataset;
    if (!state[section]) return;
    state[section] = state[section].filter((item) => item.id !== id);
    saveLocal();
    render();

    if (db) {
      try {
        await db.from(tableName).delete().eq("id", id);
      } catch {}
    }
  });

  document.getElementById("searchInput")?.addEventListener("input", render);
  document.getElementById("classFilter")?.addEventListener("change", render);

  render();

  if (db) {
    try {
      const { data, error } = await db.from(tableName).select("*").order("created_at", { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) {
        const next = { roster: [], builds: [], notes: [] };
        for (const row of data) {
          const section = ["roster", "builds", "notes"].includes(row.section) ? row.section : "notes";
          next[section].push({
            id: String(row.id),
            title: row.title || "",
            heroClass: row.hero_class || "Bárbaro",
            notes: row.notes || ""
          });
        }
        state = next;
        saveLocal();
        render();
      }
    } catch {}
  }
}

/* ===========================
   LÓGICA DE LOS SIMS
=========================== */
let simsData = [],
  extraLore = [],
  housesData = [],
  petsData = [];
let searchQuery = "",
  selectedFamily = "",
  expandedSims = new Set();

async function loadAllData() {
  if (!db) {
    renderAll();
    return;
  }
  try {
    await Promise.all([fetchSims(), fetchLore(), fetchHouses(), fetchPets()]);
  } catch (e) {
    console.error(e);
  } finally {
    updateFamilyFilterOptions();
    renderAll();
  }
}
async function fetchSims() {
  const { data } = await db.from("sims").select("*").order("id", { ascending: true });
  if (data) simsData = data;
}
async function fetchLore() {
  const { data } = await db.from("lore_events").select("*").order("id", { ascending: true });
  if (data) extraLore = data;
}
async function fetchHouses() {
  const { data } = await db.from("houses").select("*").order("id", { ascending: true });
  if (data) housesData = data;
}
async function fetchPets() {
  const { data } = await db.from("pets").select("*").order("id", { ascending: true });
  if (data) petsData = data;
}

window.switchTab = (tabId, ev) => {
  document.querySelectorAll(".tab-content").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".nav-card").forEach((el) => el.classList.remove("active"));
  document.getElementById(tabId)?.classList.add("active");
  document.getElementById("btn-" + tabId)?.classList.add("active") || ev?.currentTarget?.classList.add("active");
};
window.openModal = (id) => {
  const el = document.getElementById(id);
  if (el) el.style.display = "flex";
};
window.closeModal = (id) => {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
};
window.openSimModal = (parentId = null, editId = null) => {
  document.getElementById("simForm").reset();
  document.getElementById("simId").value = "";
  const fSel = document.getElementById("simFatherSelect"),
    mSel = document.getElementById("simMotherSelect");
  fSel.innerHTML = '<option value="">-- Ninguno --</option>';
  mSel.innerHTML = '<option value="">-- Ninguna --</option>';
  simsData.forEach((s) => {
    fSel.innerHTML += `<option value="${s.id}">${s.name}</option>`;
    mSel.innerHTML += `<option value="${s.id}">${s.name}</option>`;
  });
  if (parentId) fSel.value = parentId;
  if (editId) {
    const sim = simsData.find((s) => String(s.id) === String(editId));
    if (sim) {
      document.getElementById("simId").value = sim.id;
      document.getElementById("simName").value = sim.name || "";
      document.getElementById("simFamily").value = sim.family || "";
      document.getElementById("simGen").value = sim.generation || "Generación 1";
      fSel.value = sim.father_id || "";
      mSel.value = sim.mother_id || "";
      document.getElementById("simSpouse").value = sim.spouse || "";
      document.getElementById("simImage").value = sim.image_url || "";
      document.getElementById("simTraits").value = sim.traits || "";
      document.getElementById("simHouse").value = sim.house || "";
      document.getElementById("simLore").value = sim.lore || "";
    }
  }
  window.openModal("simModal");
};
window.saveSim = async (e) => {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById("simId").value;
  const payload = {
    father_id: document.getElementById("simFatherSelect").value || null,
    mother_id: document.getElementById("simMotherSelect").value || null,
    name: document.getElementById("simName").value,
    family: document.getElementById("simFamily").value || "Principal",
    generation: document.getElementById("simGen").value,
    spouse: document.getElementById("simSpouse").value || "",
    image_url: document.getElementById("simImage").value || "",
    traits: document.getElementById("simTraits").value || "Sin rasgos",
    house: document.getElementById("simHouse").value || "",
    lore: document.getElementById("simLore").value || ""
  };
  const res = editId
    ? await db.from("sims").update(payload).eq("id", editId)
    : await db.from("sims").insert([payload]);
  if (res.error) alert(res.error.message);
  else {
    window.closeModal("simModal");
    await fetchSims();
    updateFamilyFilterOptions();
    renderAll();
  }
};
window.openLoreModal = (editId = null) => {
  document.getElementById("loreForm").reset();
  document.getElementById("loreId").value = "";
  const sel = document.getElementById("loreSimsSelect");
  sel.innerHTML = '<option value="">-- Seleccionar Sim --</option>';
  simsData.forEach((s) => {
    sel.innerHTML += `<option value="${s.name}">${s.name}</option>`;
  });
  if (editId) {
    const ev = extraLore.find((l) => String(l.id) === String(editId));
    if (ev) {
      document.getElementById("loreId").value = ev.id;
      document.getElementById("loreTitle").value = ev.title || "";
      sel.value = ev.sims || "";
      document.getElementById("loreDesc").value = ev.desc || "";
    }
  }
  window.openModal("loreModal");
};
window.saveLoreEvent = async (e) => {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById("loreId").value;
  const payload = {
    title: document.getElementById("loreTitle").value,
    sims: document.getElementById("loreSimsSelect").value || "",
    desc: document.getElementById("loreDesc").value
  };
  const res = editId
    ? await db.from("lore_events").update(payload).eq("id", editId)
    : await db.from("lore_events").insert([payload]);
  if (res.error) alert(res.error.message);
  else {
    window.closeModal("loreModal");
    await fetchLore();
    renderAll();
  }
};
window.openHouseModal = (editId = null) => {
  document.getElementById("houseForm").reset();
  document.getElementById("houseId").value = "";
  if (editId) {
    const h = housesData.find((i) => String(i.id) === String(editId));
    if (h) {
      document.getElementById("houseId").value = h.id;
      document.getElementById("houseName").value = h.name || "";
      document.getElementById("houseWorld").value = h.world || "";
      document.getElementById("houseSims").value = h.sims || "";
      document.getElementById("houseDesc").value = h.desc || "";
    }
  }
  window.openModal("houseModal");
};
window.saveHouse = async (e) => {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById("houseId").value;
  const payload = {
    name: document.getElementById("houseName").value,
    world: document.getElementById("houseWorld").value || "",
    sims: document.getElementById("houseSims").value || "",
    desc: document.getElementById("houseDesc").value || ""
  };
  const res = editId
    ? await db.from("houses").update(payload).eq("id", editId)
    : await db.from("houses").insert([payload]);
  if (res.error) alert(res.error.message);
  else {
    window.closeModal("houseModal");
    await fetchHouses();
    renderAll();
  }
};
window.openPetModal = (parentId = null, editId = null) => {
  document.getElementById("petForm").reset();
  document.getElementById("petId").value = "";
  const sel = document.getElementById("petParentSelect");
  sel.innerHTML = '<option value="">-- Ninguno (Fundador) --</option>';
  petsData.forEach((p) => {
    sel.innerHTML += `<option value="${p.id}">${p.name}</option>`;
  });
  if (parentId) sel.value = parentId;
  if (editId) {
    const p = petsData.find((i) => String(i.id) === String(editId));
    if (p) {
      document.getElementById("petId").value = p.id;
      document.getElementById("petName").value = p.name || "";
      sel.value = p.parent_id || "";
      document.getElementById("petMeta").value = p.meta || "";
      document.getElementById("petOwner").value = p.owner || "";
      document.getElementById("petImage").value = p.image_url || "";
      document.getElementById("petDesc").value = p.desc || "";
    }
  }
  window.openModal("petModal");
};
window.savePet = async (e) => {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById("petId").value;
  const payload = {
    parent_id: document.getElementById("petParentSelect").value || null,
    name: document.getElementById("petName").value,
    meta: document.getElementById("petMeta").value || "",
    owner: document.getElementById("petOwner").value || "",
    image_url: document.getElementById("petImage").value || "",
    desc: document.getElementById("petDesc").value || ""
  };
  const res = editId
    ? await db.from("pets").update(payload).eq("id", editId)
    : await db.from("pets").insert([payload]);
  if (res.error) alert(res.error.message);
  else {
    window.closeModal("petModal");
    await fetchPets();
    renderAll();
  }
};
window.deleteItem = async (type, id) => {
  if (!db || !confirm("¿Seguro que deseas eliminar este registro?")) return;
  const table = type === "sim" ? "sims" : type === "lore" ? "lore_events" : type === "house" ? "houses" : "pets";
  await db.from(table).delete().eq("id", id);
  await loadAllData();
};
function updateFamilyFilterOptions() {
  const select = document.getElementById("familyFilter");
  if (!select) return;
  const families = [...new Set(simsData.map((s) => s.family).filter(Boolean))];
  select.innerHTML =
    '<option value="">Todas las familias</option>' +
    families.map((f) => `<option value="${f}" ${selectedFamily === f ? "selected" : ""}>${f}</option>`).join("");
}
window.handleFamilyFilter = () => {
  selectedFamily = document.getElementById("familyFilter")?.value || "";
  renderTree();
};
window.toggleSimBio = (id) => {
  expandedSims.has(String(id)) ? expandedSims.delete(String(id)) : expandedSims.add(String(id));
  renderSims();
};
window.handleSearch = () => {
  searchQuery = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  renderAll();
};
function renderTree() {
  const c = document.getElementById("treeView");
  if (!c) return;
  const list = simsData.filter(
    (s) =>
      (!searchQuery ||
        (s.name || "").toLowerCase().includes(searchQuery) ||
        (s.traits || "").toLowerCase().includes(searchQuery)) &&
      (!selectedFamily || s.family === selectedFamily)
  );
  if (!list.length) {
    c.innerHTML = `<div style="padding:40px; color:#665244;">No hay Sims en esta familia.</div>`;
    return;
  }
  const used = new Set();
  const card = (s) =>
    `<div class="sim-tree-card"><div class="sim-avatar">${s.image_url ? `<img src="${s.image_url}" alt="Sim">` : "🔮"}</div><h4>${s.name}</h4><div class="sim-tree-meta">${s.generation || ""}</div>${s.spouse ? `<div style="font-size:0.75rem;color:var(--terracotta);font-weight:600;">💍 ${s.spouse}</div>` : ""}<div class="card-actions-bottom"><button class="mini-btn" onclick="openSimModal(null,'${s.id}')">Editar</button><button class="mini-btn" onclick="openSimModal('${s.id}')">+ Hijo</button><button class="mini-btn" onclick="deleteItem('sim','${s.id}')" style="color:#a93226;">✕</button></div></div>`;
  const branch = (pids) => {
    const kids = list.filter(
      (s) => (pids.includes(String(s.father_id)) || pids.includes(String(s.mother_id))) && !used.has(String(s.id))
    );
    if (!kids.length) return "";
    return (
      "<ul>" +
      kids
        .map((k) => {
          if (used.has(String(k.id))) return "";
          const sp = list.find(
            (p) =>
              String(p.id) !== String(k.id) &&
              !used.has(String(p.id)) &&
              k.spouse &&
              (p.name || "").toLowerCase().includes(k.spouse.toLowerCase())
          );
          used.add(String(k.id));
          if (sp) {
            used.add(String(sp.id));
            return `<li><div class="couple-container">${card(k)}<div class="couple-heart">💍</div>${card(sp)}</div>${branch([String(k.id), String(sp.id)])}</li>`;
          }
          return `<li>${card(k)}${branch([String(k.id)])}</li>`;
        })
        .join("") +
      "</ul>"
    );
  };
  const roots = list.filter((s) => !s.father_id && !s.mother_id);
  c.innerHTML =
    "<ul>" +
    roots
      .map((r) => {
        if (used.has(String(r.id))) return "";
        const sp = list.find(
          (p) =>
            String(p.id) !== String(r.id) &&
            !used.has(String(p.id)) &&
            r.spouse &&
            (p.name || "").toLowerCase().includes(r.spouse.toLowerCase())
        );
        used.add(String(r.id));
        if (sp) {
          used.add(String(sp.id));
          return `<li><div class="couple-container">${card(r)}<div class="couple-heart">💍</div>${card(sp)}</div>${branch([String(r.id), String(sp.id)])}</li>`;
        }
        return `<li>${card(r)}${branch([String(r.id)])}</li>`;
      })
      .join("") +
    "</ul>";
}
function renderPetTree() {
  const c = document.getElementById("petTreeView");
  if (!c) return;
  const roots = petsData.filter((p) => !p.parent_id);
  if (!roots.length) {
    c.innerHTML = `<div style="padding:15px;color:#665244;font-size:0.85rem;">Sin linaje de mascotas.</div>`;
    return;
  }
  const b = (pid) => {
    const kids = petsData.filter((p) => String(p.parent_id) === String(pid));
    return kids.length
      ? "<ul>" +
          kids
            .map(
              (k) =>
                `<li><div class="sim-tree-card" style="width:140px;"><h4>${k.name}</h4><div class="sim-tree-meta">${k.meta || ""}</div></div>${b(k.id)}</li>`
            )
            .join("") +
          "</ul>"
      : "";
  };
  c.innerHTML =
    "<ul>" +
    roots
      .map(
        (r) =>
          `<li><div class="sim-tree-card" style="width:140px;"><h4>${r.name}</h4><div class="sim-tree-meta">${r.meta || ""}</div></div>${b(r.id)}</li>`
      )
      .join("") +
    "</ul>";
}
function renderLore() {
  const g = document.getElementById("loreGrid");
  if (!g) return;
  const items = extraLore.filter(
    (e) => !searchQuery || e.title.toLowerCase().includes(searchQuery) || e.desc.toLowerCase().includes(searchQuery)
  );
  g.innerHTML = items.length
    ? items
        .map(
          (e) =>
            `<div class="info-card"><button class="delete-btn" onclick="deleteItem('lore','${e.id}')">✕</button><h3>📖 ${e.title}</h3><div style="color:var(--theme-accent);font-size:0.78rem;">Sims: ${e.sims || "Sin definir"}</div><p style="font-size:0.85rem;">${e.desc}</p><div class="card-actions-bottom"><button class="mini-btn" onclick="openLoreModal('${e.id}')">Editar</button></div></div>`
        )
        .join("")
    : `<div class="info-card"><p>No hay capítulos.</p></div>`;
}
function renderSims() {
  const g = document.getElementById("simsGrid");
  if (!g) return;
  const items = simsData.filter(
    (s) =>
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery) ||
      (s.lore || "").toLowerCase().includes(searchQuery)
  );
  g.innerHTML = items.length
    ? items
        .map((s) => {
          const long = (s.lore || "").length > 140,
            exp = expandedSims.has(String(s.id));
          const txt = long && !exp ? s.lore.slice(0, 140) + "..." : s.lore || "";
          return `<div class="sim-expanded-card"><button class="delete-btn" onclick="deleteItem('sim','${s.id}')">✕</button><h3>${s.name}</h3><div style="color:var(--theme-accent);font-size:0.8rem;">${s.generation || ""} · ${s.family || "Principal"}</div><div class="sim-expanded-content">${txt}${long ? `<br><button class="read-more-btn" onclick="toggleSimBio('${s.id}')">${exp ? "Leer menos ▲" : "Leer más ▼"}</button>` : ""}</div><div class="card-actions-bottom" style="justify-content:flex-end;"><button class="mini-btn" onclick="openSimModal(null,'${s.id}')">Editar Ficha</button></div></div>`;
        })
        .join("")
    : `<div class="info-card"><p>No hay fichas.</p></div>`;
}
function renderHouses() {
  const g = document.getElementById("casasGrid");
  if (!g) return;
  g.innerHTML = housesData.length
    ? housesData
        .map(
          (h) =>
            `<div class="info-card"><button class="delete-btn" onclick="deleteItem('house','${h.id}')">✕</button><h3>🏰 ${h.name}</h3><p style="font-size:0.85rem;">${h.desc || ""}</p></div>`
        )
        .join("")
    : `<div class="info-card"><p>No hay residencias.</p></div>`;
}
function renderPets() {
  renderPetTree();
  const g = document.getElementById("mascotasGrid");
  if (!g) return;
  g.innerHTML = petsData.length
    ? petsData
        .map(
          (p) =>
            `<div class="info-card"><button class="delete-btn" onclick="deleteItem('pet','${p.id}')">✕</button><h3>🐾 ${p.name}</h3><p style="font-size:0.85rem;">${p.desc || ""}</p></div>`
        )
        .join("")
    : `<div class="info-card"><p>No hay mascotas.</p></div>`;
}
function updateStats() {
  const m = {
    statSims: simsData.length,
    statLore: extraLore.length,
    statHouses: housesData.length,
    statPets: petsData.length
  };
  Object.entries(m).forEach(([k, v]) => {
    const el = document.getElementById(k);
    if (el) el.innerText = v;
  });
}
function renderAll() {
  renderTree();
  renderLore();
  renderSims();
  renderHouses();
  renderPets();
  updateStats();
}

document.addEventListener("DOMContentLoaded", () => {
  mountFixedHeader();
  mountAmbientLeaves();
  mountEpicFooter();

  const game = document.body.dataset.game;
  if (document.body.classList.contains("hub-page")) initStorybookHub();
  else if (document.body.classList.contains("sims-page")) loadAllData();
  else if (game === "ac") initAnimalCrossing();
  else if (game === "divinity") initDivinity();
  else if (game === "oblivion") initOblivion();
  else if (game === "skyrim") initSkyrim();
  else if (game === "taleof") initTalesOf();
  else if (game === "diablo4") initDiablo4();
});
