const SUPABASE_URL = "https://sdmlcxqlrywncxtezjsn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vVuqmA40xDlawc6AhCT1TQ_yZ-j2wz7";
const COUPLE_AVATAR_STORAGE_KEY = "bitacora_couple_avatar_url";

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
    available: true
  },
  {
    chapter: "Capítulo II · Vida Acogedora",
    title: "Animal Crossing",
    description:
      "Diario de la isla, vecinos, colecciones, calendario de estaciones, planos y recuerdos del campamento.",
    image: "assets/games/animal-crossing.jpg",
    url: "html/animal-crossing.html",
    cta: "Próximamente",
    available: false
  },
  {
    chapter: "Capítulo III · Rivellon",
    title: "Divinity: Original Sin 2",
    description:
      "Crónicas del grupo, pactos, builds, decisiones de origen y batallas tácticas por turnos.",
    image: "assets/games/divinity-os2.jpg",
    url: "html/divinity.html",
    cta: "Próximamente",
    available: false
  },
  {
    chapter: "Capítulo IV · Thedas",
    title: "Dragon Age: Inquisition",
    description:
      "Informes de la Inquisición, compañeros, romances, fortalezas y decisiones del Consejo.",
    image: "assets/games/dragon-age.jpg",
    url: "html/dragon-age.html",
    cta: "Próximamente",
    available: false
  },
  {
    chapter: "Capítulo V · Tamriel Norte",
    title: "Skyrim",
    description:
      "Registro del Sangre de Dragón, gremios, casas, gritos y rutas por las montañas nevadas.",
    image: "assets/games/skyrim.jpg",
    url: "html/skyrim.html",
    cta: "Próximamente",
    available: false
  },
  {
    chapter: "Capítulo VI · Cyrodiil",
    title: "Oblivion",
    description:
      "Memorias de la Crisis de Oblivion, cofradías, reliquias y andanzas por Ciudad Imperial.",
    image: "assets/games/oblivion.jpg",
    url: "html/oblivion.html",
    cta: "Próximamente",
    available: false
  },
  {
    chapter: "Capítulo VII · Relato Abierto",
    title: "Tale of...",
    description:
      "Tomo reservado para tu historia de Tale of (puedes renombrar el título o enlazar su bitácora cuando la crees).",
    image: "assets/games/tale-of.jpg",
    url: "html/tale-of.html",
    cta: "Próximamente",
    available: false
  }
];

let currentBookPage = 0;
let isTurningPage = false;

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
  if (!document.body.classList.contains("has-fixed-header")) return;
  if (document.getElementById("siteHeader")) return;

  const base = document.body.dataset.base || "./";
  const isSims = document.body.classList.contains("sims-page");

  const header = document.createElement("header");
  header.id = "siteHeader";
  header.className = "site-header";
  header.innerHTML = `
    <a class="site-brand" href="${base}index.html">✦ Bitácora de Mundos</a>
    <div class="header-couple-slot">
      <button type="button" class="couple-avatar-btn" id="coupleAvatarBtn" title="Cambiar foto de pareja">
        ${renderCoupleAvatarContent()}
      </button>
      <nav class="site-nav">
        <a href="${base}index.html" class="${!isSims ? "active" : ""}">Inicio</a>
        <a href="${base}html/sims.html" class="${isSims ? "active" : ""}">Los Sims</a>
      </nav>
    </div>
  `;
  document.body.prepend(header);

  const avatarBtn = document.getElementById("coupleAvatarBtn");
  if (avatarBtn) {
    avatarBtn.addEventListener("click", () => {
      const current = getCoupleAvatarUrl();
      const nextUrl = prompt("Pega la URL de vuestra foto para el círculo del header (vacío para quitarla):", current);
      if (nextUrl === null) return;
      try {
        if (nextUrl.trim()) localStorage.setItem(COUPLE_AVATAR_STORAGE_KEY, nextUrl.trim());
        else localStorage.removeItem(COUPLE_AVATAR_STORAGE_KEY);
      } catch {}
      avatarBtn.innerHTML = renderCoupleAvatarContent();
    });
  }
}

function renderBookPageContent(index) {
  const pageEl = document.getElementById("bookPage");
  const dotsEl = document.getElementById("bookDots");
  if (!pageEl) return;

  const item = BOOK_PAGES[index] || BOOK_PAGES[0];
  const coverMarkup = item.image
    ? `<img src="${item.image}" alt="${item.title}" onerror="this.outerHTML='<div class=\\'book-cover-fallback\\'><span>📖</span><span>${item.title}</span></div>';">`
    : `<div class="book-cover-fallback"><span>🌿</span><span>${item.title}</span></div>`;

  const actionMarkup = item.available
    ? `<a class="book-open-btn" href="${item.url}">${item.cta} <span>→</span></a>`
    : `<span class="book-open-btn is-locked">${item.cta}</span>`;

  pageEl.innerHTML = `
    <div class="book-spread">
      <div class="book-cover-box">${coverMarkup}</div>
      <div class="book-details">
        <span class="book-chapter-tag">${item.chapter}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        ${actionMarkup}
      </div>
    </div>
  `;

  if (dotsEl) {
    dotsEl.innerHTML = BOOK_PAGES.map((_, i) =>
      `<button type="button" class="book-dot ${i === index ? "active" : ""}" aria-label="Ir a página ${i + 1}" onclick="turnBookTo(${i})"></button>`
    ).join("");
  }
}

window.turnBookTo = function(targetIndex, direction = "next") {
  if (isTurningPage) return;
  const total = BOOK_PAGES.length;
  const normalized = ((targetIndex % total) + total) % total;
  if (normalized === currentBookPage) return;

  const pageEl = document.getElementById("bookPage");
  if (!pageEl) {
    currentBookPage = normalized;
    renderBookPageContent(currentBookPage);
    return;
  }

  isTurningPage = true;
  const turnClass = direction === "prev" ? "is-turning-prev" : "is-turning-next";
  pageEl.classList.add(turnClass);

  setTimeout(() => {
    currentBookPage = normalized;
    renderBookPageContent(currentBookPage);
    pageEl.classList.remove("is-turning-next", "is-turning-prev");
    isTurningPage = false;
  }, 360);
};

function initStorybookHub() {
  renderBookPageContent(currentBookPage);
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  if (prevBtn) prevBtn.addEventListener("click", () => window.turnBookTo(currentBookPage - 1, "prev"));
  if (nextBtn) nextBtn.addEventListener("click", () => window.turnBookTo(currentBookPage + 1, "next"));
}

let simsData = [];
let extraLore = [];
let housesData = [];
let petsData = [];

let searchQuery = "";
let selectedFamily = "";
let expandedSims = new Set();

async function loadAllData() {
  if (!db) {
    renderAll();
    return;
  }
  try {
    await Promise.all([fetchSims(), fetchLore(), fetchHouses(), fetchPets()]);
  } catch (err) {
    console.error("Error cargando datos:", err);
  } finally {
    updateFamilyFilterOptions();
    renderAll();
  }
}

async function fetchSims() {
  if (!db) return;
  const { data, error } = await db.from('sims').select('*').order('id', { ascending: true });
  if (!error && data) simsData = data;
}

async function fetchLore() {
  if (!db) return;
  const { data, error } = await db.from('lore_events').select('*').order('id', { ascending: true });
  if (!error && data) extraLore = data;
}

async function fetchHouses() {
  if (!db) return;
  const { data, error } = await db.from('houses').select('*').order('id', { ascending: true });
  if (!error && data) housesData = data;
}

async function fetchPets() {
  if (!db) return;
  const { data, error } = await db.from('pets').select('*').order('id', { ascending: true });
  if (!error && data) petsData = data;
}

window.switchTab = function(tabId, ev) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-card').forEach(el => el.classList.remove('active'));

  const targetTab = document.getElementById(tabId);
  if (targetTab) targetTab.classList.add('active');

  const activeBtn = document.getElementById('btn-' + tabId);
  if (activeBtn) activeBtn.classList.add('active');
  else if (ev && ev.currentTarget) ev.currentTarget.classList.add('active');
};

window.openModal = function(id) { document.getElementById(id).style.display = 'flex'; };
window.closeModal = function(id) { document.getElementById(id).style.display = 'none'; };

window.openSimModal = function(parentId = null, editId = null) {
  document.getElementById('simForm').reset();
  document.getElementById('simId').value = "";

  const fatherSelect = document.getElementById('simFatherSelect');
  const motherSelect = document.getElementById('simMotherSelect');

  fatherSelect.innerHTML = '<option value="">-- Ninguno --</option>';
  motherSelect.innerHTML = '<option value="">-- Ninguna --</option>';

  simsData.forEach(sim => {
    fatherSelect.innerHTML += `<option value="${sim.id}">${sim.name} (${sim.generation || ''})</option>`;
    motherSelect.innerHTML += `<option value="${sim.id}">${sim.name} (${sim.generation || ''})</option>`;
  });

  if (parentId) fatherSelect.value = parentId;

  if (editId) {
    document.getElementById('simModalTitle').innerText = "Editar Sim";
    const sim = simsData.find(s => String(s.id) === String(editId));
    if (sim) {
      document.getElementById('simId').value = sim.id;
      document.getElementById('simName').value = sim.name || "";
      document.getElementById('simFamily').value = sim.family || "";
      document.getElementById('simGen').value = sim.generation || "Generación 1";
      fatherSelect.value = sim.father_id || "";
      motherSelect.value = sim.mother_id || "";
      document.getElementById('simSpouse').value = sim.spouse || "";
      document.getElementById('simImage').value = sim.image_url || "";
      document.getElementById('simTraits').value = sim.traits || "";
      document.getElementById('simHouse').value = sim.house || "";
      document.getElementById('simLore').value = sim.lore || "";
    }
  } else {
    document.getElementById('simModalTitle').innerText = "Añadir Nuevo Sim";
  }
  window.openModal('simModal');
};

window.saveSim = async function(e) {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById('simId').value;
  const fatherVal = document.getElementById('simFatherSelect').value;
  const motherVal = document.getElementById('simMotherSelect').value;

  const simPayload = {
    father_id: fatherVal ? fatherVal : null,
    mother_id: motherVal ? motherVal : null,
    name: document.getElementById('simName').value,
    family: document.getElementById('simFamily').value || "Principal",
    generation: document.getElementById('simGen').value,
    spouse: document.getElementById('simSpouse').value || "",
    image_url: document.getElementById('simImage').value || "",
    traits: document.getElementById('simTraits').value || "Sin rasgos",
    house: document.getElementById('simHouse').value || "",
    lore: document.getElementById('simLore').value || ""
  };

  const res = editId
    ? await db.from('sims').update(simPayload).eq('id', editId)
    : await db.from('sims').insert([simPayload]);

  if (res.error) alert("Error al guardar Sim: " + res.error.message);
  else {
    window.closeModal('simModal');
    await fetchSims();
    updateFamilyFilterOptions();
    renderAll();
  }
};

window.openLoreModal = function(editId = null) {
  document.getElementById('loreForm').reset();
  document.getElementById('loreId').value = "";

  const simsSelect = document.getElementById('loreSimsSelect');
  simsSelect.innerHTML = '<option value="">-- Seleccionar Sim --</option>';
  simsData.forEach(sim => {
    simsSelect.innerHTML += `<option value="${sim.name}">${sim.name}</option>`;
  });

  if (editId) {
    const ev = extraLore.find(l => String(l.id) === String(editId));
    if (ev) {
      document.getElementById('loreId').value = ev.id;
      document.getElementById('loreTitle').value = ev.title || "";
      simsSelect.value = ev.sims || "";
      document.getElementById('loreDesc').value = ev.desc || "";
    }
  }
  window.openModal('loreModal');
};

window.saveLoreEvent = async function(e) {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById('loreId').value;
  const payload = {
    title: document.getElementById('loreTitle').value,
    sims: document.getElementById('loreSimsSelect').value || "",
    desc: document.getElementById('loreDesc').value
  };

  const res = editId
    ? await db.from('lore_events').update(payload).eq('id', editId)
    : await db.from('lore_events').insert([payload]);

  if (res.error) alert("Error: " + res.error.message);
  else {
    window.closeModal('loreModal');
    await fetchLore();
    renderAll();
  }
};

window.openHouseModal = function(editId = null) {
  document.getElementById('houseForm').reset();
  document.getElementById('houseId').value = "";

  if (editId) {
    const h = housesData.find(item => String(item.id) === String(editId));
    if (h) {
      document.getElementById('houseId').value = h.id;
      document.getElementById('houseName').value = h.name || "";
      document.getElementById('houseWorld').value = h.world || "";
      document.getElementById('houseSims').value = h.sims || "";
      document.getElementById('houseDesc').value = h.desc || "";
    }
  }
  window.openModal('houseModal');
};

window.saveHouse = async function(e) {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById('houseId').value;
  const payload = {
    name: document.getElementById('houseName').value,
    world: document.getElementById('houseWorld').value || "",
    sims: document.getElementById('houseSims').value || "",
    desc: document.getElementById('houseDesc').value || ""
  };

  const res = editId
    ? await db.from('houses').update(payload).eq('id', editId)
    : await db.from('houses').insert([payload]);

  if (res.error) alert("Error: " + res.error.message);
  else {
    window.closeModal('houseModal');
    await fetchHouses();
    renderAll();
  }
};

window.openPetModal = function(parentId = null, editId = null) {
  document.getElementById('petForm').reset();
  document.getElementById('petId').value = "";

  const select = document.getElementById('petParentSelect');
  select.innerHTML = '<option value="">-- Ninguno (Fundador) --</option>';
  petsData.forEach(p => {
    select.innerHTML += `<option value="${p.id}">${p.name} (${p.meta || ''})</option>`;
  });
  if (parentId) select.value = parentId;

  if (editId) {
    const pet = petsData.find(item => String(item.id) === String(editId));
    if (pet) {
      document.getElementById('petId').value = pet.id;
      document.getElementById('petName').value = pet.name || "";
      select.value = pet.parent_id || "";
      document.getElementById('petMeta').value = pet.meta || "";
      document.getElementById('petOwner').value = pet.owner || "";
      document.getElementById('petImage').value = pet.image_url || "";
      document.getElementById('petDesc').value = pet.desc || "";
    }
  }
  window.openModal('petModal');
};

window.savePet = async function(e) {
  e.preventDefault();
  if (!db) return;
  const editId = document.getElementById('petId').value;
  const parentSelectVal = document.getElementById('petParentSelect').value;

  const payload = {
    parent_id: parentSelectVal ? parentSelectVal : null,
    name: document.getElementById('petName').value,
    meta: document.getElementById('petMeta').value || "",
    owner: document.getElementById('petOwner').value || "",
    image_url: document.getElementById('petImage').value || "",
    desc: document.getElementById('petDesc').value || ""
  };

  const res = editId
    ? await db.from('pets').update(payload).eq('id', editId)
    : await db.from('pets').insert([payload]);

  if (res.error) alert("Error: " + res.error.message);
  else {
    window.closeModal('petModal');
    await fetchPets();
    renderAll();
  }
};

window.deleteItem = async function(type, id) {
  if (!db) return;
  if (!confirm("¿Seguro que deseas eliminar este registro?")) return;
  const table = type === 'sim' ? 'sims' : type === 'lore' ? 'lore_events' : type === 'house' ? 'houses' : 'pets';
  const { error } = await db.from(table).delete().eq('id', id);
  if (error) alert("Error: " + error.message);
  await loadAllData();
};

function updateFamilyFilterOptions() {
  const select = document.getElementById('familyFilter');
  if (!select) return;
  const families = [...new Set(simsData.map(s => s.family).filter(Boolean))];
  let html = '<option value="">Todas las familias</option>';
  families.forEach(f => {
    html += `<option value="${f}" ${selectedFamily === f ? 'selected' : ''}>${f}</option>`;
  });
  select.innerHTML = html;
}

window.handleFamilyFilter = function() {
  const select = document.getElementById('familyFilter');
  selectedFamily = select ? select.value : "";
  renderTree();
};

function renderTree() {
  const container = document.getElementById('treeView');
  if (!container) return;

  let filteredSims = simsData.filter(s =>
    (s.name && s.name.toLowerCase().includes(searchQuery)) ||
    (s.traits && s.traits.toLowerCase().includes(searchQuery))
  );
  if (selectedFamily) filteredSims = filteredSims.filter(s => s.family === selectedFamily);

  if (filteredSims.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding:40px; color:#695547;">No hay Sims en esta familia. ¡Añade tu primer fundador!</div>`;
    return;
  }

  function renderSingleCard(sim) {
    const avatarContent = sim.image_url ? `<img src="${sim.image_url}" alt="Sim">` : `🔮`;
    return `
      <div class="sim-tree-card">
        <div class="sim-avatar">${avatarContent}</div>
        <h4>${sim.name}</h4>
        <div class="sim-tree-meta">${sim.generation || ''}</div>
        ${sim.spouse ? `<div style="font-size:0.75rem; color:#9c5a3c; font-weight:600;">💍 ${sim.spouse}</div>` : ''}
        ${sim.traits ? `<div style="font-size:0.7rem; color:#695547; margin-top:2px;">${sim.traits}</div>` : ''}
        <div class="card-actions-bottom">
          <button class="mini-btn" onclick="openSimModal(null, '${sim.id}')">Editar</button>
          <button class="mini-btn" onclick="openSimModal('${sim.id}')">+ Hijo</button>
          <button class="mini-btn" onclick="deleteItem('sim', '${sim.id}')" style="color:#a93226;">✕</button>
        </div>
      </div>
    `;
  }

  const renderedSimIds = new Set();

  function buildRecursiveTree(parentIds) {
    const children = filteredSims.filter(s =>
      (parentIds.includes(String(s.father_id)) || parentIds.includes(String(s.mother_id))) &&
      !renderedSimIds.has(String(s.id))
    );
    if (children.length === 0) return '';

    let branchHtml = '<ul>';
    children.forEach(child => {
      if (renderedSimIds.has(String(child.id))) return;
      const partner = filteredSims.find(p =>
        String(p.id) !== String(child.id) &&
        !renderedSimIds.has(String(p.id)) &&
        (
          (child.spouse && p.name && p.name.toLowerCase().includes(child.spouse.toLowerCase())) ||
          (p.spouse && child.name && child.name.toLowerCase().includes(p.spouse.toLowerCase())) ||
          filteredSims.some(grandchild =>
            (String(grandchild.father_id) === String(child.id) && String(grandchild.mother_id) === String(p.id)) ||
            (String(grandchild.mother_id) === String(child.id) && String(grandchild.father_id) === String(p.id))
          )
        )
      );

      renderedSimIds.add(String(child.id));
      if (partner) {
        renderedSimIds.add(String(partner.id));
        branchHtml += `
          <li>
            <div class="couple-container">
              ${renderSingleCard(child)}
              <div class="couple-heart">💍</div>
              ${renderSingleCard(partner)}
            </div>
            ${buildRecursiveTree([String(child.id), String(partner.id)])}
          </li>
        `;
      } else {
        branchHtml += `<li>${renderSingleCard(child)}${buildRecursiveTree([String(child.id)])}</li>`;
      }
    });
    return branchHtml + '</ul>';
  }

  const rootSims = filteredSims.filter(s => !s.father_id && !s.mother_id);
  let treeHtml = '<ul>';
  rootSims.forEach(sim => {
    if (renderedSimIds.has(String(sim.id))) return;
    const partner = rootSims.find(p =>
      String(p.id) !== String(sim.id) &&
      !renderedSimIds.has(String(p.id)) &&
      (
        (sim.spouse && p.name && p.name.toLowerCase().includes(sim.spouse.toLowerCase())) ||
        (p.spouse && sim.name && sim.name.toLowerCase().includes(p.spouse.toLowerCase())) ||
        filteredSims.some(child =>
          (String(child.father_id) === String(sim.id) && String(child.mother_id) === String(p.id)) ||
          (String(child.mother_id) === String(sim.id) && String(child.father_id) === String(p.id))
        )
      )
    );
    renderedSimIds.add(String(sim.id));
    if (partner) {
      renderedSimIds.add(String(partner.id));
      treeHtml += `
        <li>
          <div class="couple-container">
            ${renderSingleCard(sim)}
            <div class="couple-heart">💍</div>
            ${renderSingleCard(partner)}
          </div>
          ${buildRecursiveTree([String(sim.id), String(partner.id)])}
        </li>
      `;
    } else {
      treeHtml += `<li>${renderSingleCard(sim)}${buildRecursiveTree([String(sim.id)])}</li>`;
    }
  });
  container.innerHTML = treeHtml + '</ul>';
}

function renderPetTree() {
  const container = document.getElementById('petTreeView');
  if (!container) return;
  const filteredPets = petsData.filter(p =>
    (p.name && p.name.toLowerCase().includes(searchQuery)) ||
    (p.meta && p.meta.toLowerCase().includes(searchQuery))
  );
  if (filteredPets.length === 0) {
    container.innerHTML = `<div style="padding:15px; color:#695547; font-size:0.8rem;">No hay linaje de mascotas registrado.</div>`;
    return;
  }
  function buildPetBranch(parentId) {
    const children = filteredPets.filter(p => String(p.parent_id) === String(parentId));
    if (children.length === 0) return '';
    let html = '<ul>';
    children.forEach(child => {
      const avatarContent = child.image_url ? `<img src="${child.image_url}" alt="Mascota">` : `🐾`;
      html += `
        <li>
          <div class="sim-tree-card" style="width:140px;">
            <div class="sim-avatar">${avatarContent}</div>
            <h4>${child.name}</h4>
            <div class="sim-tree-meta">${child.meta || ''}</div>
            <div class="card-actions-bottom">
              <button class="mini-btn" onclick="openPetModal(null, '${child.id}')">Editar</button>
              <button class="mini-btn" onclick="openPetModal('${child.id}')">+ Cachorro</button>
            </div>
          </div>
          ${buildPetBranch(child.id)}
        </li>
      `;
    });
    return html + '</ul>';
  }
  const roots = filteredPets.filter(p => !p.parent_id);
  let html = '<ul>';
  roots.forEach(root => {
    const avatarContent = root.image_url ? `<img src="${root.image_url}" alt="Mascota">` : `🐾`;
    html += `
      <li>
        <div class="sim-tree-card" style="width:140px;">
          <div class="sim-avatar">${avatarContent}</div>
          <h4>${root.name}</h4>
          <div class="sim-tree-meta">${root.meta || ''}</div>
          <div class="card-actions-bottom">
            <button class="mini-btn" onclick="openPetModal(null, '${root.id}')">Editar</button>
            <button class="mini-btn" onclick="openPetModal('${root.id}')">+ Cachorro</button>
          </div>
        </div>
        ${buildPetBranch(root.id)}
      </li>
    `;
  });
  container.innerHTML = html + '</ul>';
}

function renderLore() {
  const loreGrid = document.getElementById('loreGrid');
  if (!loreGrid) return;
  let html = '';
  extraLore.forEach(ev => {
    if (searchQuery && !ev.title.toLowerCase().includes(searchQuery) && !ev.desc.toLowerCase().includes(searchQuery)) return;
    html += `
      <div class="info-card">
        <button class="delete-btn" onclick="deleteItem('lore', '${ev.id}')">✕</button>
        <h3>📖 ${ev.title}</h3>
        <div class="meta" style="color:#9c5a3c; font-size:0.78rem;">Sims: ${ev.sims || 'Sin definir'}</div>
        <p style="font-size:0.85rem;">${ev.desc}</p>
        <div class="card-actions-bottom">
          <button class="mini-btn" onclick="openLoreModal('${ev.id}')">Editar Capítulo</button>
        </div>
      </div>
    `;
  });
  loreGrid.innerHTML = html || `<div class="empty-state">No hay eventos de historia registrados.</div>`;
}

window.toggleSimBio = function(id) {
  if (expandedSims.has(String(id))) expandedSims.delete(String(id));
  else expandedSims.add(String(id));
  renderSims();
};

function renderSims() {
  const simsGrid = document.getElementById('simsGrid');
  if (!simsGrid) return;
  let html = '';
  simsData.forEach(sim => {
    if (searchQuery && !sim.name.toLowerCase().includes(searchQuery) && !(sim.lore && sim.lore.toLowerCase().includes(searchQuery))) return;
    const avatarContent = sim.image_url ? `<img src="${sim.image_url}" alt="Sim" style="width:100%; height:100%; object-fit:cover;">` : `👤`;
    const loreText = sim.lore || "";
    const isLong = loreText.length > 140;
    const isExpanded = expandedSims.has(String(sim.id));
    const displayLore = (isLong && !isExpanded) ? loreText.substring(0, 140) + "..." : loreText;

    html += `
      <div class="sim-expanded-card">
        <button class="delete-btn" onclick="deleteItem('sim', '${sim.id}')">✕</button>
        <div style="display:flex; align-items:flex-start; gap:16px; flex-wrap:wrap;">
          <div style="width:60px; height:60px; border-radius:50%; background:#e6d7be; overflow:hidden; border:2px solid #b99f7d; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${avatarContent}
          </div>
          <div style="flex:1; min-width:220px;">
            <h3 style="margin-bottom:2px; font-size:1.2rem; color:#1f352b;">${sim.name}</h3>
            <div class="meta" style="color:#9c5a3c; font-size:0.8rem; margin-bottom:8px; font-weight:600;">${sim.generation || ''} • Dinastía: ${sim.family || 'Principal'}</div>
            <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:0.83rem; margin-bottom:8px; color:#695547;">
              ${sim.spouse ? `<span>💍 <strong>Cónyuge:</strong> ${sim.spouse}</span>` : ''}
              ${sim.traits ? `<span>✨ <strong>Rasgos:</strong> ${sim.traits}</span>` : ''}
              ${sim.house ? `<span>🏡 <strong>Hogar:</strong> ${sim.house}</span>` : ''}
            </div>
            <div class="sim-expanded-content" style="font-size:0.88rem; line-height:1.45;">
              ${displayLore || '<span style="color:#8a7968; font-style:italic;">Sin biografía registrada.</span>'}
              ${isLong ? `<br><button class="read-more-btn" onclick="toggleSimBio('${sim.id}')">${isExpanded ? 'Leer menos ▲' : 'Leer más ▼'}</button>` : ''}
            </div>
          </div>
        </div>
        <div class="card-actions-bottom" style="justify-content:flex-end;">
          <button class="mini-btn" onclick="openSimModal(null, '${sim.id}')">Editar Ficha</button>
        </div>
      </div>
    `;
  });
  simsGrid.innerHTML = html || `<div class="empty-state">No hay fichas de Sims registradas.</div>`;
}

function renderHouses() {
  const housesGrid = document.getElementById('casasGrid');
  if (!housesGrid) return;
  let html = '';
  housesData.forEach(h => {
    if (searchQuery && !h.name.toLowerCase().includes(searchQuery) && !h.world.toLowerCase().includes(searchQuery)) return;
    const residentSims = simsData.filter(s => s.house && s.house.toLowerCase().trim() === h.name.toLowerCase().trim());
    const finalResidents = residentSims.map(s => s.name).join(', ') || h.sims || 'Sin asignación';
    html += `
      <div class="info-card">
        <button class="delete-btn" onclick="deleteItem('house', '${h.id}')">✕</button>
        <h3>🏰 ${h.name}</h3>
        <div class="meta" style="font-size:0.78rem;">📍 Mundo: ${h.world || 'Mundo Sim'}</div>
        <div class="meta" style="color:#9c5a3c; font-size:0.78rem;">👥 Residentes: ${finalResidents}</div>
        <p style="font-size:0.85rem;">${h.desc || "Sin notas."}</p>
        <div class="card-actions-bottom">
          <button class="mini-btn" onclick="openHouseModal('${h.id}')">Editar Residencia</button>
        </div>
      </div>
    `;
  });
  housesGrid.innerHTML = html || `<div class="empty-state">No hay residencias registradas.</div>`;
}

function renderPets() {
  renderPetTree();
  const mascotasGrid = document.getElementById('mascotasGrid');
  if (!mascotasGrid) return;
  let html = '';
  petsData.forEach(p => {
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery) && !p.owner.toLowerCase().includes(searchQuery)) return;
    html += `
      <div class="info-card">
        <button class="delete-btn" onclick="deleteItem('pet', '${p.id}')">✕</button>
        <h3>🐾 ${p.name}</h3>
        <div class="meta" style="font-size:0.78rem;">${p.meta || ''} • Dueño: ${p.owner || ''}</div>
        <p style="font-size:0.85rem;">${p.desc || "Sin notas."}</p>
        <div class="card-actions-bottom">
          <button class="mini-btn" onclick="openPetModal(null, '${p.id}')">Editar Mascota</button>
        </div>
      </div>
    `;
  });
  mascotasGrid.innerHTML = html || `<div class="empty-state">No hay mascotas registradas.</div>`;
}

function updateStats() {
  const map = {
    statSims: simsData.length,
    statLore: extraLore.length,
    statHouses: housesData.length,
    statPets: petsData.length
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  });
}

window.handleSearch = function() {
  const input = document.getElementById('searchInput');
  if (input) {
    searchQuery = input.value.toLowerCase().trim();
    renderAll();
  }
};

function renderAll() {
  renderTree();
  renderLore();
  renderSims();
  renderHouses();
  renderPets();
  updateStats();
}

document.addEventListener('DOMContentLoaded', () => {
  mountFixedHeader();
  if (document.body.classList.contains('hub-page')) {
    initStorybookHub();
  } else {
    loadAllData();
  }
});
