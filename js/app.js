const SUPABASE_URL = "https://sdmlcxqlrywncxtezjsn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vVuqmA40xDlawc6AhCT1TQ_yZ-j2wz7";
const COUPLE_AVATAR_STORAGE_KEY = "bitacora_couple_avatar_url";
const BOOK_OPEN_KEY = "bitacora_book_opened";

const db =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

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
      "Cuaderno de campamento, vecinos, estaciones, colecciones y paseos bajo los pinos.",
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
      "Crónicas del grupo, pactos elementales, builds y decisiones que marcaron el viaje.",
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
      "Registro del Sangre de Dragón, gremios, hogares y rutas por las cumbres nevadas.",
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
      "Memorias de las puertas, cofradías, reliquias y paseos por Ciudad Imperial.",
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
    chapter: "Capítulo VII · Relato Abierto",
    title: "Tales of",
    description:
      "Tomo reservado para tu historia de Tales of: capítulos, personajes y notas de partida.",
    image: "assets/games/tale-of.jpg",
    url: "html/tales-of.html",
    cta: "Abrir tomo Tales of",
    accent: "#634582",
    glow: "rgba(99, 69, 130, 0.25)",
    badgeBg: "rgba(99, 69, 130, 0.16)",
    paper: "#f8f5fb",
    gradient: "linear-gradient(135deg, #2d1f3d, #634582)",
    icon: "📜"
  }
];

let currentBookPage = 0;
let isTurningPage = false;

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
    return `<img src="${url}" alt="Foto de pareja" onerror="this.remove(); this.parentElement.textContent='💑';">`;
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
      </div>
      <p class="footer-copy">Registro de jueguitos · El grimorio de los novios</p>
    </div>
  `;
  document.body.appendChild(footer);
}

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

  leftEl.innerHTML = `
    <div class="book-cover-box">
      <img src="${item.image}" alt="${item.title}" onerror="this.outerHTML='<div class=\\'book-cover-art\\' style=\\'background:${item.gradient}\\'><span>${item.icon}</span><span>${item.title}</span></div>';" />
    </div>
    <span class="page-turn-hint">‹ Toca para retroceder</span>
  `;

  rightEl.innerHTML = `
    <span class="book-chapter-tag">${item.chapter}</span>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <a class="book-open-btn" href="${item.url}">${item.cta} <span>→</span></a>
    <span class="page-turn-hint">Toca para pasar ›</span>
  `;

  if (dotsEl) {
    dotsEl.innerHTML = BOOK_PAGES.map((p, i) =>
      `<button type="button" class="book-dot ${i === index ? "active" : ""}" aria-label="${p.title}" onclick="turnBookTo(${i}, '${i >= index ? "forward" : "backward"}')"></button>`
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

window.turnBookTo = function(targetIndex, direction = "forward") {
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

  const leftEl = document.getElementById("leftPage");
  const rightEl = document.getElementById("rightPage");

  leftEl?.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    window.turnBookTo(currentBookPage - 1, "backward");
  });

  rightEl?.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    window.turnBookTo(currentBookPage + 1, "forward");
  });
}

/* BITÁCORA CON SUPABASE (tabla game_entries) + FALLBACK LOCALSTORAGE */
async function initGameJournal(gameKey) {
  const localKey = `bitacora_journal_${gameKey}`;
  const grid = document.getElementById("journalGrid");
  const modal = document.getElementById("journalModal");
  const form = document.getElementById("journalForm");
  const searchEl = document.getElementById("gameSearchInput");
  const statEl = document.getElementById("statGameEntries");
  if (!grid || !modal || !form) return;

  let entries = [];
  let activeCategory = "all";
  let query = "";

  const readLocal = () => {
    try {
      return JSON.parse(localStorage.getItem(localKey) || "[]");
    } catch {
      return [];
    }
  };
  const writeLocal = (list) => {
    try {
      localStorage.setItem(localKey, JSON.stringify(list));
    } catch {}
  };

  const loadEntries = async () => {
    entries = readLocal();
    if (!db) return;
    try {
      const { data, error } = await db
        .from("game_entries")
        .select("*")
        .eq("game_key", gameKey)
        .order("id", { ascending: false });
      if (!error && Array.isArray(data)) {
        entries = data.map((r) => ({
          id: r.id,
          title: r.title,
          meta: r.category || "Crónica",
          desc: r.content || ""
        }));
        writeLocal(entries);
      }
    } catch {}
  };

  const render = () => {
    if (statEl) statEl.textContent = String(entries.length);
    const filtered = entries
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => {
        const matchCat = activeCategory === "all" || entry.meta === activeCategory;
        const q = query.toLowerCase().trim();
        const matchQ =
          !q ||
          (entry.title || "").toLowerCase().includes(q) ||
          (entry.desc || "").toLowerCase().includes(q);
        return matchCat && matchQ;
      });

    if (!filtered.length) {
      grid.innerHTML = `<div class="info-card"><h3>✦ Sin entradas aquí</h3><p>Añade una nueva entrada o cambia de pestaña.</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        ({ entry, idx }) => `
      <div class="info-card">
        <button class="delete-btn" data-idx="${idx}" data-id="${entry.id || ""}" title="Eliminar">✕</button>
        <h3>${entry.title}</h3>
        <div class="meta" style="color:var(--theme-accent); font-size:0.8rem; font-weight:700;">${entry.meta || "Crónica"}</div>
        <p style="font-size:0.88rem; line-height:1.5;">${entry.desc}</p>
      </div>
    `
      )
      .join("");

    grid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.idx);
        const dbId = btn.dataset.id;
        if (db && dbId) {
          try {
            await db.from("game_entries").delete().eq("id", dbId);
          } catch {}
        }
        entries = entries.filter((_, i) => i !== idx);
        writeLocal(entries);
        render();
      });
    });
  };

  const openModal = () => {
    modal.style.display = "flex";
  };
  document.getElementById("openJournalModalBtn")?.addEventListener("click", openModal);
  document.getElementById("openJournalModalBtnInline")?.addEventListener("click", openModal);
  document.getElementById("closeJournalModalBtn")?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  document.querySelectorAll("[data-game-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-game-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.gameTab || "all";
      render();
    });
  });

  searchEl?.addEventListener("input", () => {
    query = searchEl.value || "";
    render();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const item = {
      title: document.getElementById("journalTitle").value.trim(),
      meta: document.getElementById("journalMeta").value.trim(),
      desc: document.getElementById("journalDesc").value.trim()
    };
    if (db) {
      try {
        const { data, error } = await db
          .from("game_entries")
          .insert([{ game_key: gameKey, title: item.title, category: item.meta, content: item.desc }])
          .select()
          .single();
        if (!error && data) item.id = data.id;
      } catch {}
    }
    entries.unshift(item);
    writeLocal(entries);
    form.reset();
    modal.style.display = "none";
    render();
  });

  await loadEntries();
  render();
}

/* LÓGICA DE LOS SIMS (SUPABASE) */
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
  if (document.body.classList.contains("hub-page")) initStorybookHub();
  else if (document.body.classList.contains("sims-page")) loadAllData();
  else if (document.body.dataset.game) initGameJournal(document.body.dataset.game);
});
