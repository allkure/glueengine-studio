/* GlueEngine Studio — Step 2: Minimalist Multi-Protein Gallery + Per-Quadrant Glue Selector & 3-Act Ternary Binding Animation */

const MAX_SLOTS = 4;

const PROTEIN_CATALOG = [
  { id: "ALK",     name: "ALK",     pdbId: "9XZG", url: "pdbs/singles/ALK.pdb",     color: "#8B5CB0", aaFull: "1,620", domainLabel: "KD 318 aa",     role: "RTK Oncogene",          context: "ALK+ NSCLC",     e3Default: "CRBN" },
  { id: "MET",     name: "c-MET",   pdbId: "2WGJ", url: "pdbs/singles/MET.pdb",     color: "#289A84", aaFull: "1,390", domainLabel: "KD 289 aa",     role: "RTK Oncogene",          context: "NSCLC Bypass",   e3Default: "CRBN" },
  { id: "METex14", name: "METex14", pdbId: "4A4C", url: "pdbs/singles/MET.pdb",     color: "#0D9488", aaFull: "1,343", domainLabel: "ΔEx14 289 aa",  role: "c-Cbl-Lost RTK",        context: "METex14 NSCLC",  e3Default: "c-Cbl" },
  { id: "KRAS",    name: "KRAS",    pdbId: "7RPZ", url: "pdbs/singles/KRAS.pdb",    color: "#DC2626", aaFull: "189",   domainLabel: "G12D 168 aa",   role: "GTPase (Exploratory)",  context: "Pending GDP",    e3Default: "CRBN" },
  { id: "CDK12",   name: "CDK12",   pdbId: "6TD3", url: "pdbs/singles/CDK12.pdb",   color: "#4F46E5", aaFull: "1,490", domainLabel: "KD 333 aa",     role: "Glue Scale Anchor",     context: "CR8 · 6TD3",     e3Default: "DDB1" },
  { id: "ENL",     name: "ENL",     pdbId: "9DUR", url: "pdbs/singles/ENL.pdb",     color: "#EA580C", aaFull: "559",   domainLabel: "YEATS 138 aa",  role: "SuFEx Chiral Bench",    context: "dHTC1 · 9DUR",   e3Default: "CRBN" },
  { id: "GSPT1",   name: "GSPT1",   pdbId: "5HXB", url: "pdbs/singles/GSPT1.pdb",   color: "#D97706", aaFull: "499",   domainLabel: "D3 195 aa",     role: "CRBN DMS (FEP)",        context: "Hanzl/Winter",   e3Default: "CRBN" },
  { id: "BRD4",    name: "BRD4",    pdbId: "5T35", url: "pdbs/singles/BRD4.pdb",    color: "#7C3AED", aaFull: "1,362", domainLabel: "BD2 111 aa",    role: "VHL DMS (FEP)",         context: "MZ1 Flip",       e3Default: "VHL"  },
  { id: "SMARCA2", name: "SMARCA2", pdbId: "6HAX", url: "pdbs/singles/SMARCA2.pdb", color: "#0284C7", aaFull: "1,590", domainLabel: "BD 115 aa",     role: "VHL DMS (FEP)",         context: "ACBI1 Flip",     e3Default: "VHL"  },
  { id: "IKZF1",   name: "IKZF1",   pdbId: "6H0F", url: "pdbs/singles/IKZF1.pdb",   color: "#0D9488", aaFull: "519",   domainLabel: "ZnF2 32 aa",    role: "Zinc-Finger TF",        context: "GluePCA DMS",    e3Default: "CRBN" },
  { id: "CRBN",    name: "CRBN",    pdbId: "5HXB", url: "pdbs/singles/CRBN.pdb",    color: "#EB653B", aaFull: "442",   domainLabel: "380 aa res.",   role: "E3 Substrate Receptor", context: "CRL4 Ligase",    e3Default: null },
  { id: "VHL",     name: "VHL",     pdbId: "5T35", url: "pdbs/singles/VHL.pdb",     color: "#2563EB", aaFull: "213",   domainLabel: "149 aa res.",   role: "E3 Substrate Receptor", context: "CRL2 Ligase",    e3Default: null },
  { id: "CBL",     name: "c-Cbl",   pdbId: "4A4C", url: "pdbs/singles/CBL.pdb",     color: "#0891B2", aaFull: "906",   domainLabel: "TKB-RING 388",  role: "Native RTK E3 Ligase",  context: "pY371 Active",   e3Default: null },
];

const GLUE_STAGE_LABEL = {
  ALLKURE_ALK_01: "✦ In Silico Validated",
  ALLKURE_MET_01: "✦ In Silico Validated",
  ALLKURE_MET_CBL01: "✦ Mechanistic Candidate",
  ALLKURE_KRAS_01: "✦ Exploratory (Pending GDP)",
  ALLKURE_KRAS_02: "✦ Exploratory (Pending GDP)",
  ALLKURE_ALK_02: "✦ Exploratory",
  ALLKURE_MET_02: "✦ Exploratory",
  ALLKURE_MET_CBL02: "✦ Exploratory",
  CR8_6TD3: "ΔΔG −7.1 vs Roscovitine",
  DHTC1_9DUR: "5.4× Chiral MD Drop",
  TRI_611: "Phase 1/2",
  Pomalidomide: "FDA Approved",
  CC_885: "HREX FEP · 5HXB",
  MZ1: "HREX FEP · R69Q −1.2",
  ARV_771: "Uncrystallized Limit",
  ACBI1_FWZ: "HREX FEP · R69Q +4.8",
};

const E3_COLORS = { CRBN: "#EB653B", VHL: "#2563EB", "c-Cbl": "#0891B2", DDB1: "#6366F1" };
const HIDDEN_GLUE_IDS = new Set(["R2_04_LEAD2_C5Me", "LEAD3_GE02096", "LEAD2_GE01852", "HYB1_Benzox6_3Quin", "R2_04_2FQ"]);

const state = {
  studioData: null,
  catalog: [...PROTEIN_CATALOG],
  pdbCache: new Map(),
  // Each slot: { id, rep, glueId, spinning, dragging, animating, animTimer, viewer, model }
  slots: [],
  rafId: null,
};

const $ = (id) => document.getElementById(id);

async function init() {
  try {
    state.studioData = await (await fetch("studio_data.json?v=2")).json();
  } catch (e) {
    console.error("Failed to load studio_data.json", e);
  }
  renderPills();
  setupProteinMenu();
  const params = new URLSearchParams(window.location.search);
  const demo = params.get("demo");
  if (demo === "showcase" || demo === "alk-fep" || demo === "cbl-cloud") {
    const preset = demo === "alk-fep"
      ? [{ id: "ALK", glueId: "ALLKURE_ALK_01", dmsOpen: true, rep: "atoms" }]
      : demo === "cbl-cloud"
      ? [{ id: "METex14", glueId: "ALLKURE_MET_CBL01", dmsOpen: true, rep: "ribbon" }]
      : [
          { id: "ALK",     glueId: "ALLKURE_ALK_01",    dmsOpen: true,  rep: "ribbon" },
          { id: "MET",     glueId: "ALLKURE_MET_01",    dmsOpen: false, rep: "ribbon" },
          { id: "METex14", glueId: "ALLKURE_MET_CBL01", dmsOpen: true,  rep: "ribbon" },
          { id: "CDK12",   glueId: "CR8_6TD3",          dmsOpen: false, rep: "ribbon" },
        ];
    for (const item of preset) {
      state.slots.push({
        id: item.id,
        rep: item.rep || "ribbon",
        glueId: item.glueId,
        needsBindAnim: false,
        complexFormed: true,
        dmsOpen: item.dmsOpen,
        dmsFocusKey: null,
        spinning: false,
        dragging: false,
        animating: false,
        animTimer: null,
        viewer: null,
        model: null,
        paneEl: null,
      });
    }
    renderPills();
    await rebuildStage();
    if (demo === "showcase") {
      const metPane = state.slots[1] && state.slots[1].paneEl;
      if (metPane) {
        const btn = metPane.querySelector('.glue-pill[data-gid="ALLKURE_MET_01"]');
        if (btn && btn.onmouseenter) btn.onmouseenter();
      }
    }
  } else {
    await toggleProtein("ALK");
  }
  startSpinLoop();

  window.addEventListener("resize", () => {
    for (const s of state.slots) {
      if (s.viewer) { s.viewer.resize(); s.viewer.render(); }
    }
  });
}

function setupProteinMenu() {
  const wrap = $("proteinMenuWrap");
  const btn = $("menuToggleBtn");
  const menu = $("proteinDropdown");
  if (!wrap || !btn || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!menu.classList.contains("open"));
  });

  menu.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

function getDmsSummary(targetId) {
  if (!state.studioData) return null;
  const t = state.studioData.targets.find((x) => x.id === targetId);
  return t && t.dms_summary && Array.isArray(t.dms_summary.rows) && t.dms_summary.rows.length
    ? t.dms_summary
    : null;
}

function getGluesForTarget(targetId) {
  if (!state.studioData) return [];
  const t = state.studioData.targets.find((x) => x.id === targetId);
  if (!t || !t.glue_ids) return [];
  return t.glue_ids
    .filter((gid) => !HIDDEN_GLUE_IDS.has(gid))
    .map((gid) => state.studioData.glues[gid])
    .filter(Boolean);
}

function renderPills() {
  const wrap = $("proteinPills");
  wrap.innerHTML = "";
  const activeIds = new Set(state.slots.map((s) => s.id));
  $("slotCounter").textContent = `${state.slots.length} / ${MAX_SLOTS}`;

  for (const p of state.catalog) {
    const isActive = activeIds.has(p.id);
    const btn = document.createElement("button");
    btn.className = "prot-pill" + (isActive ? " active" : "");
    btn.style.setProperty("--pill-color", p.color);
    btn.setAttribute("role", "menuitemcheckbox");
    btn.setAttribute("aria-checked", String(isActive));
    btn.innerHTML = `
      <span class="prot-pill-left">
        <span class="dot"></span>
        <span>${p.name}</span>
      </span>
      <span class="prot-pill-meta">${p.aaFull} aa</span>
    `;
    btn.onclick = () => toggleProtein(p.id);
    wrap.appendChild(btn);
  }
}

async function toggleProtein(id) {
  const idx = state.slots.findIndex((s) => s.id === id);
  if (idx >= 0) {
    stopSlotAnim(state.slots[idx]);
    state.slots.splice(idx, 1);
    renderPills();
    await rebuildStage();
    return;
  }

  if (state.slots.length >= MAX_SLOTS) {
    stopSlotAnim(state.slots[0]);
    state.slots.shift();
  }

  state.slots.push({
    id,
    rep: "ribbon",
    glueId: null,
    needsBindAnim: false,
    complexFormed: false,
    dmsOpen: false,
    dmsFocusKey: null,
    spinning: true,
    dragging: false,
    animating: false,
    animTimer: null,
    viewer: null,
    model: null,
    paneEl: null,
  });
  renderPills();
  await rebuildStage();
}

function stopSlotAnim(slot) {
  if (slot && slot.animTimer) {
    clearInterval(slot.animTimer);
    slot.animTimer = null;
  }
  if (slot) slot.animating = false;
}

async function fetchPdbText(url) {
  if (state.pdbCache.has(url)) return state.pdbCache.get(url);
  const text = await (await fetch(url)).text();
  state.pdbCache.set(url, text);
  return text;
}

/* ==================== 3-ACT CINEMA TERNARY BINDING CHOREOGRAPHY ====================
 * Given a bound ternary PDB (Chain B = E3, Chain C = Target, Chain L = Glue):
 *   0. Exact SO(3) align so Glue sits at (0,0,0), E3 is strictly +Y (top), Target is -Y (bottom).
 *   1. Act 1 (0 -> 42%): Glue rolls rotating from bottom-right (+32, -20, +5) -> stops dead-center (0,0,0);
 *                        E3 enters from top-right (+24, +24, 0); Target retreats back to bottom-left (-18, -14, -10).
 *   2. Act 2 (42 -> 74%): E3 (top-right) & Target (bottom-left) glide smoothly onto center Glue -> complex forms!
 *   3. Act 3 (74 -> 100%): Formed ternary complex rotates cleanly from -38 deg diagonal -> 0 deg VERTICAL!
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function fmtCoord(v) {
  return v.toFixed(3).padStart(8, " ");
}

function buildTernaryAnimationTrajectory(pdbText, nFrames = 42) {
  const atoms = [];
  for (const line of pdbText.split("\n")) {
    if (line.startsWith("ATOM  ") || line.startsWith("HETATM")) {
      const resn = line.slice(17, 20).trim();
      if (resn === "HOH") continue;
      const chain = line[21];
      const x = parseFloat(line.slice(30, 38));
      const y = parseFloat(line.slice(38, 46));
      const z = parseFloat(line.slice(46, 54));
      if (Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(z)) continue;
      atoms.push({
        chain,
        resn,
        prefix: line.slice(0, 30),
        suffix: line.slice(54),
        x, y, z,
      });
    }
  }

  // Centroids of B (E3), C (Target), L (Glue)
  const centroid = (pred) => {
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const a of atoms) {
      if (pred(a)) { sx += a.x; sy += a.y; sz += a.z; n++; }
    }
    return n ? [sx / n, sy / n, sz / n] : [0, 0, 0];
  };
  const cB = centroid((a) => a.chain === "B");
  const cC = centroid((a) => a.chain === "C");
  const cL = centroid((a) => a.chain === "L");

  // Shift so Glue sits at (0, 0, 0)
  for (const a of atoms) {
    a.x -= cL[0]; a.y -= cL[1]; a.z -= cL[2];
  }
  // Exact SO(3) rotation putting (cB - cC) onto +Y = (0, 1, 0)
  let vy = [cB[0] - cC[0], cB[1] - cC[1], cB[2] - cC[2]];
  const vlen = Math.hypot(vy[0], vy[1], vy[2]) || 1;
  vy = [vy[0] / vlen, vy[1] / vlen, vy[2] / vlen];

  const ref = Math.abs(vy[0]) < 0.85 ? [1, 0, 0] : [0, 0, 1];
  // vx = normalize(cross(vy, ref))
  let vx = [
    vy[1] * ref[2] - vy[2] * ref[1],
    vy[2] * ref[0] - vy[0] * ref[2],
    vy[0] * ref[1] - vy[1] * ref[0],
  ];
  const vxlen = Math.hypot(vx[0], vx[1], vx[2]) || 1;
  vx = [vx[0] / vxlen, vx[1] / vxlen, vx[2] / vxlen];
  // vz = cross(vx, vy) => det = +1!
  const vz = [
    vx[1] * vy[2] - vx[2] * vy[1],
    vx[2] * vy[0] - vx[0] * vy[2],
    vx[0] * vy[1] - vx[1] * vy[0],
  ];

  // Store vertically-aligned bound coordinates (bx, by, bz)
  for (const a of atoms) {
    const px = a.x, py = a.y, pz = a.z;
    a.bx = px * vx[0] + py * vx[1] + pz * vx[2];
    a.by = px * vy[0] + py * vy[1] + pz * vy[2];
    a.bz = px * vz[0] + py * vz[1] + pz * vz[2];
  }

  const tiltMax = -0.70; // -40 deg diagonal during Acts 1 & 2 -> rotates to 0 deg vertical in Act 3!
  const chunks = [];

  for (let fi = 0; fi < nFrames; fi++) {
    const u = fi / (nFrames - 1);

    // Act 1 (0 -> 0.42): Glue rolls from bottom-right -> stops dead-center (0,0,0)
    const pGlue = u <= 0.42 ? easeOutCubic(u / 0.42) : 1.0;
    const glueSpin = (1.0 - pGlue) * Math.PI * 3.0; // 1.5 full rotations as it rolls in!
    const gOffX = 32.0 * (1.0 - pGlue);
    const gOffY = -20.0 * (1.0 - pGlue);
    const gOffZ = 5.0 * (1.0 - pGlue);

    // Target (Chain C) pulls back to bottom-left/back in Act 1, then glides to (0,0,0) in Act 2
    let tOffX = 0, tOffY = 0, tOffZ = 0;
    if (u <= 0.36) {
      const pBack = easeOutCubic(u / 0.36);
      // Starts slightly left, pulls smoothly backwards to bottom-left (-18, -13, -11)
      tOffX = -5.0 - 13.0 * pBack;
      tOffY = -3.0 - 10.0 * pBack;
      tOffZ = -11.0 * pBack;
    } else if (u <= 0.74) {
      const pDock = easeInOutCubic((u - 0.36) / 0.38);
      tOffX = -18.0 * (1.0 - pDock);
      tOffY = -13.0 * (1.0 - pDock);
      tOffZ = -11.0 * (1.0 - pDock);
    }

    // E3 Ligase (Chain B + ZN) enters from top-right (+26, +24, +2) -> docks onto Glue in Act 2
    let eOffX = 0, eOffY = 0, eOffZ = 0;
    if (u <= 0.42) {
      const pEnt = easeOutCubic(u / 0.42);
      eOffX = 28.0 - 12.0 * pEnt;
      eOffY = 25.0 - 9.0 * pEnt;
      eOffZ = 3.0 * (1.0 - pEnt);
    } else if (u <= 0.74) {
      const pDock = easeInOutCubic((u - 0.42) / 0.32);
      eOffX = 16.0 * (1.0 - pDock);
      eOffY = 16.0 * (1.0 - pDock);
      eOffZ = 0.0;
    }

    // Act 3 (0.74 -> 1.00): Whole formed complex rotates smoothly from -40 deg diagonal -> 0 deg VERTICAL!
    const pVert = u <= 0.74 ? 0.0 : easeInOutCubic((u - 0.74) / 0.26);
    const zAngle = tiltMax * (1.0 - pVert);
    const yReveal = 0.32 * pVert; // gentle cinematic 3D twist while standing vertical!

    const cosZ = Math.cos(zAngle), sinZ = Math.sin(zAngle);
    const cosY = Math.cos(yReveal), sinY = Math.sin(yReveal);
    const cosG = Math.cos(glueSpin), sinG = Math.sin(glueSpin);

    chunks.push(`MODEL     ${String(fi + 1).padStart(4, " ")}\n`);
    for (const a of atoms) {
      let x = a.bx, y = a.by, z = a.bz;
      if (a.chain === "L") {
        // Spin glue around its own center while rolling to (0,0,0)
        const rx = x * cosG - z * sinG;
        const rz = x * sinG + z * cosG;
        const ry = y * cosG - rz * sinG * 0.35;
        x = rx; y = ry; z = rz;
        // Apply diagonal tilt once docked, then add rolling offset
        const tx = x * cosZ - y * sinZ;
        const ty = x * sinZ + y * cosZ;
        x = tx + gOffX;
        y = ty + gOffY;
        z = z + gOffZ;
      } else if (a.chain === "C") {
        const tx = x * cosZ - y * sinZ;
        const ty = x * sinZ + y * cosZ;
        x = tx + tOffX;
        y = ty + tOffY;
        z = z + tOffZ;
      } else {
        // E3 chain B and its coordinated ZN ion move rigidly together
        const tx = x * cosZ - y * sinZ;
        const ty = x * sinZ + y * cosZ;
        x = tx + eOffX;
        y = ty + eOffY;
        z = z + eOffZ;
      }

      // Apply subtle Act-3 Y-axis reveal turn on whole assembly
      if (pVert > 0) {
        const rx = x * cosY - z * sinY;
        const rz = x * sinY + z * cosY;
        x = rx; z = rz;
      }

      chunks.push(`${a.prefix}${fmtCoord(x)}${fmtCoord(y)}${fmtCoord(z)}${a.suffix}\n`);
    }
    chunks.push("ENDMDL\n");
  }
  return chunks.join("");
}

/* ==================== STAGE RENDERING ==================== */
async function rebuildStage() {
  const stage = $("stage");
  const n = state.slots.length;
  stage.className = `stage cols-${Math.max(1, n)}`;
  stage.innerHTML = "";

  if (n === 0) {
    stage.innerHTML = `<div class="empty-state">Select up to 4 proteins above to view.</div>`;
    return;
  }

  for (const slot of state.slots) {
    const prot = state.catalog.find((p) => p.id === slot.id);
    if (!prot) continue;

    const availGlues = getGluesForTarget(slot.id);
    const activeGlue = slot.glueId && state.studioData ? state.studioData.glues[slot.glueId] : null;

    const pane = document.createElement("div");
    pane.className = "protein-pane";

    const gluePillsHtml = availGlues.length
      ? `<div class="glue-dock">
           <div class="glue-preview"></div>
           <div class="glue-pills">
             <span class="glue-tag-lbl">Glues</span>
             ${availGlues.map((g) => {
               const isDisc = Boolean(g.is_discovery);
               const tierCls = g.tier === "Mechanistic Candidate" ? "is-discovery tier-mechanistic"
                             : g.tier === "Exploratory" ? "is-discovery tier-exploratory"
                             : isDisc ? "is-discovery"
                             : (g.verdict === "GO_FOR_SYNTHESIS" || g.verdict === "VALIDATED_VHL" || g.verdict === "CALIBRATION_REF" ? "verdict-go"
                             : g.verdict === "REJECTED_BY_MD" ? "verdict-bad" : "");
               const shortLbl = g.name.split(" (")[0];
               const prefix = isDisc ? `<span class="disc-star">✦</span>` : `<span class="gdot"></span>`;
               return `<button class="glue-pill ${tierCls} ${slot.glueId === g.id ? "active" : ""}" data-gid="${g.id}">${prefix}${shortLbl}</button>`;
             }).join("")}
             ${activeGlue ? `<button class="replay-btn" title="Replay binding animation">↺</button>` : ""}
           </div>
         </div>`
      : "";

    const stageLabel = activeGlue ? (GLUE_STAGE_LABEL[activeGlue.id] || activeGlue.verdict_badge) : "";
    const stageCls = activeGlue && activeGlue.tier === "Mechanistic Candidate" ? "m-mechanistic"
                   : activeGlue && activeGlue.tier === "Exploratory" ? "m-exploratory"
                   : activeGlue && activeGlue.is_discovery ? "m-discovery" : "";
    const metricBits = [];
    if (activeGlue && activeGlue.md) {
      const dgShow = Number.isFinite(activeGlue.md.dG_bridge) ? activeGlue.md.dG_bridge : activeGlue.md.dG_3body;
      metricBits.push(`<span class="m-e3">${activeGlue.e3}</span>`);
      metricBits.push(`<span class="m-val">ΔG_bridge ${dgShow.toFixed(1)}</span>`);
      if (Number.isFinite(activeGlue.md.dG_binE3)) {
        metricBits.push(`<span class="m-val">binE3 ${activeGlue.md.dG_binE3.toFixed(1)}</span>`);
      }
      if (Number.isFinite(activeGlue.md.strain_relaxed)) {
        metricBits.push(`<span class="m-val">Strain ${activeGlue.md.strain_relaxed.toFixed(2)}</span>`);
      }
      metricBits.push(`<span class="${stageCls}">${stageLabel}</span>`);
    }
    const metricHtml = metricBits.length
      ? `<div class="metric-whisper">${metricBits.join('<span class="m-sep">·</span>')}</div>`
      : "";

    const dmsData = activeGlue
      ? (activeGlue.dms_override || (!activeGlue.is_discovery ? getDmsSummary(slot.id) : null))
      : null;
    const dmsBtnLbl = activeGlue && activeGlue.id === "ALLKURE_ALK_01" ? "FEP"
                    : activeGlue && activeGlue.id === "ALLKURE_MET_CBL01" ? "4A4C E2"
                    : "DMS / FEP";
    const dmsVisibleCls = activeGlue && dmsData && slot.complexFormed && !slot.needsBindAnim ? "visible" : "";
    const dmsHtml = activeGlue && dmsData
      ? `<div class="dms-wrap ${dmsVisibleCls}">
           <button class="dms-btn ${slot.dmsOpen ? "active" : ""}" type="button" title="Zoom into ternary interface & visualize mutations / transfer geometry">
             <span class="dms-pulse"></span>
             <span>${dmsBtnLbl}</span>
           </button>
           <div class="dms-tray ${slot.dmsOpen ? "open" : ""}">
             <div class="dms-legend">
               <span class="dms-legend-items">
                 <span class="dms-leg-item"><span class="dms-dot esc"></span>Escape</span>
                 <span class="dms-leg-item"><span class="dms-dot safe"></span>Tolerated</span>
               </span>
               <button class="dms-reset-btn" type="button" style="display:${slot.dmsFocusKey ? "inline-block" : "none"}">Overview</button>
             </div>
             <div class="dms-chips"></div>
             <div class="dms-detail"></div>
           </div>
         </div>`
      : "";

    pane.innerHTML = `
      <div class="pane-top">
        <div class="pane-id">
          <span class="pane-color-dot" style="background:${prot.color}"></span>
          <span class="pane-name">${prot.name}</span>
          <span class="pane-pdb">${activeGlue ? `+ ${activeGlue.e3}` : prot.pdbId}</span>
        </div>
        <div class="pane-right-stack">
          <div class="pane-controls">
            <button class="rep-btn ${slot.rep === "ribbon" ? "active" : ""}" data-rep="ribbon">Ribbon</button>
            <button class="rep-btn ${slot.rep === "cloud" ? "active" : ""}" data-rep="cloud">Cloud</button>
            <button class="rep-btn ${slot.rep === "ss" ? "active" : ""}" data-rep="ss">2° Str</button>
            <button class="rep-btn ${slot.rep === "atoms" ? "active" : ""}" data-rep="atoms">Atoms</button>
            <button class="close-btn" title="Remove">×</button>
          </div>
          <div class="protein-meta">
            <span>${prot.aaFull} aa (${prot.domainLabel})</span><span class="pm-sep">·</span><span class="pm-role">${prot.role}</span><span class="pm-sep pm-ctx-sep">·</span><span class="pm-ctx">${prot.context}</span>
          </div>
        </div>
      </div>
      ${dmsHtml}
      <div class="canvas-host"></div>
      <div class="pane-bottom">
        ${gluePillsHtml}
        ${metricHtml}
      </div>
    `;
    stage.appendChild(pane);
    slot.paneEl = pane;

    const host = pane.querySelector(".canvas-host");

    // Wire DMS button & interactive hotspot tray
    if (activeGlue && dmsData) {
      setupSlotDmsUi(slot, prot, activeGlue, dmsData, n);
    }

    // Representation switcher
    pane.querySelectorAll(".rep-btn").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        pane.querySelectorAll(".rep-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        slot.rep = b.dataset.rep;
        applyStyle(slot, prot, activeGlue);
      };
    });

    // Remove pane
    pane.querySelector(".close-btn").onclick = (e) => {
      e.stopPropagation();
      toggleProtein(slot.id);
    };

    // Per-quadrant bottom-left glue pills + hover 2D structure preview
    const previewEl = pane.querySelector(".glue-preview");
    pane.querySelectorAll(".glue-pill").forEach((gp) => {
      const g = state.studioData.glues[gp.dataset.gid];
      gp.onmouseenter = () => {
        if (!previewEl || !g) return;
        const dgVal = g.md ? (Number.isFinite(g.md.dG_bridge) ? g.md.dG_bridge : g.md.dG_3body).toFixed(1) : "—";
        const strainBit = g.md && Number.isFinite(g.md.strain_relaxed) ? ` · Strain ${g.md.strain_relaxed.toFixed(2)}` : "";
        const binBit = g.md && Number.isFinite(g.md.dG_binE3) ? ` · binE3 ${g.md.dG_binE3.toFixed(1)}` : "";
        const tierTxt = g.tier || g.verdict_badge || "";
        const tierColor = g.tier === "Mechanistic Candidate" ? "#0891B2"
                        : g.tier === "Exploratory" ? "#B45309" : "#059669";
        if (g.is_discovery && !g.reveal_structure) {
          previewEl.innerHTML = `
            <div class="glue-preview-hdr">
              <span style="color:${tierColor}">✦ ${g.name}</span>
              <span style="font-family:var(--mono);font-size:10px;color:${tierColor}">${tierTxt}</span>
            </div>
            <div class="glue-preview-redacted">
              <span class="redacted-lock">Structure Confidential</span>
            </div>
            <div class="glue-preview-meta">${g.e3} · ΔG_bridge ${dgVal}${binBit}${strainBit}</div>
          `;
        } else if (g.is_discovery && g.reveal_structure) {
          previewEl.innerHTML = `
            <div class="glue-preview-hdr">
              <span style="color:${tierColor}">✦ ${g.name}</span>
              <span style="font-family:var(--mono);font-size:10px;color:${tierColor}">${tierTxt}</span>
            </div>
            <div class="glue-preview-svg">${g.svg_light || g.svg}</div>
            <div class="glue-preview-meta">${g.e3} · ΔG_bridge ${dgVal}${binBit}${strainBit}${g.chem_props ? `<br/>${g.chem_props}` : ""}</div>
          `;
        } else {
          previewEl.innerHTML = `
            <div class="glue-preview-hdr">
              <span>${g.name}</span>
              <span style="font-family:var(--mono);font-size:10px;color:var(--teal)">${g.verdict_badge}</span>
            </div>
            <div class="glue-preview-svg">${g.svg_light || g.svg}</div>
            <div class="glue-preview-meta">${g.e3} · ΔG_bridge ${dgVal}${binBit}${strainBit}</div>
          `;
        }
        previewEl.classList.add("visible");
      };
      gp.onmouseleave = () => { if (previewEl) previewEl.classList.remove("visible"); };
      gp.onclick = async (e) => {
        e.stopPropagation();
        if (previewEl) previewEl.classList.remove("visible");
        stopSlotAnim(slot);
        // Toggle off if already selected, else select & trigger 3-act binding animation!
        const nextId = slot.glueId === g.id ? null : g.id;
        slot.glueId = nextId;
        slot.needsBindAnim = Boolean(nextId);
        slot.complexFormed = false;
        slot.dmsOpen = false;
        slot.dmsFocusKey = null;
        await rebuildStage();
      };
    });

    const replayBtn = pane.querySelector(".replay-btn");
    if (replayBtn && activeGlue) {
      replayBtn.onclick = (e) => {
        e.stopPropagation();
        slot.dmsOpen = false;
        slot.dmsFocusKey = null;
        slot.complexFormed = false;
        const dw = pane.querySelector(".dms-wrap");
        if (dw) dw.classList.remove("visible");
        const db = pane.querySelector(".dms-btn");
        if (db) db.classList.remove("active");
        const dt = pane.querySelector(".dms-tray");
        if (dt) dt.classList.remove("open");
        playSlotBindingAnimation(slot, prot, activeGlue, n);
      };
    }

    // Click toggles spin; drag orbits smoothly
    let downX = 0, downY = 0;
    host.addEventListener("pointerdown", (e) => {
      downX = e.clientX; downY = e.clientY; slot.dragging = true;
    });
    host.addEventListener("pointerup", (e) => {
      slot.dragging = false;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 5 && !slot.animating) {
        slot.spinning = !slot.spinning;
      }
    });
    host.addEventListener("pointerleave", () => { slot.dragging = false; });

    const viewer = $3Dmol.createViewer(host, {
      backgroundColor: "#FFFFFF",
      antialias: true,
      cartoonQuality: 10,
    });
    slot.viewer = viewer;

    if (activeGlue && activeGlue.pdb) {
      await loadTernaryAndAnimate(slot, prot, activeGlue, n, slot.needsBindAnim);
      slot.needsBindAnim = false;
    } else {
      const pdbText = await fetchPdbText(prot.url);
      slot.model = viewer.addModel(pdbText, "pdb");
      applyStyle(slot, prot, null);
      viewer.zoomTo();
      viewer.zoom(n === 3 ? 0.76 : n === 4 ? 0.85 : 0.90);
      viewer.render();
    }
  }
}

async function loadTernaryAndAnimate(slot, prot, glue, nSlots, shouldAnimate = true) {
  const v = slot.viewer;
  const rawPdb = await fetchPdbText(glue.pdb);
  const nFrames = 42;
  const multiPdb = buildTernaryAnimationTrajectory(rawPdb, nFrames);

  v.removeAllModels();
  v.removeAllSurfaces();
  slot.model = v.addModelsAsFrames(multiPdb, "pdb");
  slot.nFrames = nFrames;

  // Frame camera nicely on the FINAL vertical bound complex (with room for entrance!)
  v.setFrame(nFrames - 1);
  applyStyle(slot, prot, glue, shouldAnimate);
  v.zoomTo();
  v.zoom(nSlots === 3 ? 0.62 : nSlots === 4 ? 0.70 : 0.76);
  v.render();

  if (shouldAnimate) {
    slot.complexFormed = false;
    playSlotBindingAnimation(slot, prot, glue, nSlots);
  } else {
    slot.complexFormed = true;
    applyStyle(slot, prot, glue, false);
    if (slot.dmsOpen) {
      const dmsData = glue.dms_override || (!glue.is_discovery ? getDmsSummary(slot.id) : null);
      if (dmsData) renderDmsOverlay3D(slot, prot, glue, dmsData, true);
    } else {
      v.render();
    }
  }
}

function playSlotBindingAnimation(slot, prot, glue, nSlots = 1) {
  stopSlotAnim(slot);
  const v = slot.viewer;
  if (!v || !slot.model || !slot.nFrames) return;

  v.removeAllShapes();
  v.removeAllLabels();
  slot.animating = true;
  // Reset camera to vertical overview before replay
  v.setFrame(slot.nFrames - 1);
  v.zoomTo();
  v.zoom(nSlots === 3 ? 0.62 : nSlots === 4 ? 0.70 : 0.76);
  // During live 42-frame motion, keep clean ribbon/sticks so every frame flies at 60 FPS;
  // if user chose Cloud, apply the sculptural VDW surface cleanly as soon as the complex locks!
  applyStyle(slot, prot, glue, true);

  let frame = 0;
  v.setFrame(0);
  v.render();

  slot.animTimer = setInterval(() => {
    frame++;
    if (frame >= slot.nFrames) {
      stopSlotAnim(slot);
      slot.complexFormed = true;
      v.setFrame(slot.nFrames - 1);
      // Re-apply full representation (including Cloud surface if selected!) once locked vertical
      applyStyle(slot, prot, glue, false);
      v.render();
      slot.spinning = true;
      // Reveal the DMS button smoothly right below the protein name now that complex has formed!
      if (slot.paneEl) {
        const dw = slot.paneEl.querySelector(".dms-wrap");
        if (dw) dw.classList.add("visible");
      }
      return;
    }
    v.setFrame(frame);
    v.render();
  }, 52); // ~2.2 seconds smooth cinematic 3-act choreography!
}

/* ==================== 3D DMS THERMAL ESCAPE VISUALIZER ==================== */
function rowKey(r) {
  return `${r.chain}:${r.resi}:${r.mutation}`;
}

function shortMutName(mut) {
  return String(mut).split(" (")[0];
}

function nearestAtomPairToGlue(model, chain, resi) {
  const resAtoms = model.selectedAtoms({ chain, resi });
  const glueAtoms = model.selectedAtoms({ chain: "L" });
  if (!resAtoms.length || !glueAtoms.length) return null;

  // Prefer sidechain heavy atoms (non-backbone) for cleanest atomic clash vectors
  const bb = new Set(["N", "CA", "C", "O"]);
  const scAtoms = resAtoms.filter((a) => !bb.has(a.atom));
  const candAtoms = scAtoms.length ? scAtoms : resAtoms;

  let bestD2 = Infinity;
  let bestR = candAtoms[0];
  let bestG = glueAtoms[0];
  for (const ra of candAtoms) {
    for (const ga of glueAtoms) {
      const dx = ra.x - ga.x, dy = ra.y - ga.y, dz = ra.z - ga.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < bestD2) { bestD2 = d2; bestR = ra; bestG = ga; }
    }
  }

  // Sidechain centroid (or CA) for glowing thermal aura sphere
  let cx = 0, cy = 0, cz = 0;
  for (const a of candAtoms) { cx += a.x; cy += a.y; cz += a.z; }
  cx /= candAtoms.length; cy /= candAtoms.length; cz /= candAtoms.length;

  return {
    dist: Math.sqrt(bestD2),
    resAtom: bestR,
    glueAtom: bestG,
    center: { x: cx, y: cy, z: cz },
  };
}

function setupSlotDmsUi(slot, prot, activeGlue, dmsData, nSlots) {
  const pane = slot.paneEl;
  const btn = pane.querySelector(".dms-btn");
  const tray = pane.querySelector(".dms-tray");
  const chipsEl = pane.querySelector(".dms-chips");
  const detailEl = pane.querySelector(".dms-detail");
  const resetBtn = pane.querySelector(".dms-reset-btn");
  if (!btn || !tray || !chipsEl) return;

  // Sort: escape hotspots first (by |ddG| + exp_score), then tolerated
  const rows = [...dmsData.rows].sort((a, b) => {
    if (a.is_escape !== b.is_escape) return a.is_escape ? -1 : 1;
    return (b.exp_score || 0) - (a.exp_score || 0);
  });

  const renderTray = () => {
    chipsEl.innerHTML = "";
    resetBtn.style.display = slot.dmsFocusKey ? "inline-block" : "none";

    for (const r of rows) {
      const k = rowKey(r);
      const isFocused = slot.dmsFocusKey === k;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `dms-chip ${r.is_escape ? "esc" : "safe"} ${isFocused ? "active" : ""}`;
      const ddg = Number.isFinite(r.ddG_3body) && r.ddG_3body !== 0
        ? `${r.ddG_3body > 0 ? "+" : ""}${r.ddG_3body.toFixed(1)}`
        : (r.is_escape ? "Hot" : "Safe");
      chip.innerHTML = `<span class="dms-dot ${r.is_escape ? "esc" : "safe"}"></span><span>${shortMutName(r.mutation)}</span><span class="dms-val">${ddg}</span>`;
      chip.onclick = (e) => {
        e.stopPropagation();
        slot.dmsFocusKey = slot.dmsFocusKey === k ? null : k;
        renderTray();
        renderDmsOverlay3D(slot, prot, activeGlue, dmsData, true);
      };
      chipsEl.appendChild(chip);
    }

    const focused = rows.find((r) => rowKey(r) === slot.dmsFocusKey);
    if (focused && slot.model) {
      const pair = nearestAtomPairToGlue(slot.model, focused.chain, focused.resi);
      const distStr = pair ? `${pair.dist.toFixed(1)} Å from glue` : "";
      const ddgVal = Number.isFinite(focused.ddG_3body)
        ? `ΔΔG ${focused.ddG_3body >= 0 ? "+" : ""}${focused.ddG_3body.toFixed(1)} kcal/mol`
        : "";
      const cls = focused.is_escape ? "d-esc" : "d-safe";
      const tag = focused.is_escape ? "ESCAPE HOTSPOT" : "TOLERATED / SENSITIVE";
      const note = focused.note ? `<br/>${focused.note}` : "";
      detailEl.innerHTML = `<span class="${cls}">${tag}</span> · <strong>${focused.mutation}</strong><br/>${ddgVal}${distStr ? ` · ${distStr}` : ""}${note}`;
      detailEl.classList.add("visible");
    } else {
      detailEl.innerHTML = "";
      detailEl.classList.remove("visible");
    }
  };

  resetBtn.onclick = (e) => {
    e.stopPropagation();
    slot.dmsFocusKey = null;
    renderTray();
    renderDmsOverlay3D(slot, prot, activeGlue, dmsData, true);
  };

  btn.onclick = (e) => {
    e.stopPropagation();
    if (slot.animating) return;
    slot.dmsOpen = !slot.dmsOpen;
    slot.dmsFocusKey = null;
    btn.classList.toggle("active", slot.dmsOpen);
    tray.classList.toggle("open", slot.dmsOpen);

    if (slot.dmsOpen) {
      renderTray();
      renderDmsOverlay3D(slot, prot, activeGlue, dmsData, true);
    } else {
      exitDmsOverlay3D(slot, prot, activeGlue, nSlots);
    }
  };

  if (slot.dmsOpen) renderTray();
}

function renderDmsOverlay3D(slot, prot, activeGlue, dmsData, animateZoom = true) {
  const v = slot.viewer;
  if (!v || !slot.model) return;

  v.removeAllSurfaces();
  v.removeAllShapes();
  v.removeAllLabels();
  v.setStyle({}, {});

  const e3Color = E3_COLORS[activeGlue.e3] || "#EB653B";
  const tgtColor = prot.color;

  // 1. Context style for Bulk E3 (B), Target (C), and Holo E2 (E) — honors Ribbon / Cloud / 2° Str / Atoms live!
  if (slot.rep === "cloud") {
    v.setStyle({ chain: ["B", "C", "E"] }, { cartoon: { opacity: 0.0 } });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.28, color: e3Color }, { chain: "B" });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.28, color: tgtColor }, { chain: "C" });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.30, color: "#475569" }, { chain: "E" });
  } else if (slot.rep === "ss") {
    v.setStyle({ chain: ["B", "C", "E"] }, {
      cartoon: {
        colorfunc: (a) => (a.ss === "h" ? "#289A84" : a.ss === "s" ? "#EB653B" : "#94A3B8"),
        opacity: 0.44,
        thickness: 0.32,
      },
    });
  } else if (slot.rep === "atoms") {
    v.setStyle({ chain: "B" }, { stick: { radius: 0.09, colorscheme: "Jmol", opacity: 0.48 } });
    v.setStyle({ chain: "C" }, { stick: { radius: 0.09, colorscheme: "Jmol", opacity: 0.48 } });
    v.setStyle({ chain: "E" }, { stick: { radius: 0.09, color: "#475569", opacity: 0.42 } });
  } else {
    v.setStyle({ chain: "B" }, { cartoon: { color: e3Color, opacity: 0.36, thickness: 0.30 } });
    v.setStyle({ chain: "C" }, { cartoon: { color: tgtColor, opacity: 0.36, thickness: 0.30 } });
    v.setStyle({ chain: "E" }, { cartoon: { color: "#475569", opacity: 0.42, thickness: 0.30 } });
  }

  // 2. Luminous Solar-Gold Glue Centerpiece + Subtle Translucent Golden Pocket Aura
  v.setStyle({ chain: "L" }, {
    stick: { radius: 0.30, colorscheme: "orangeCarbon" },
    sphere: { scale: 0.36, colorscheme: "orangeCarbon" },
  });
  v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.16, color: "#F59E0B" }, { chain: "L" });
  v.setStyle({ resn: "ZN" }, { sphere: { radius: 0.72, color: "#8B5CB0", opacity: 0.65 } });

  // Helper: draw bold, unmistakable rounded laser-dash segments between two 3D points!
  const addLaserDashes = (p1, p2, color, radius, alpha) => {
    const dx = p2.x - p1.x, dy = p2.y - p1.y, dz = p2.z - p1.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.4) return;
    const step = 0.85;
    const dashFrac = 0.52;
    const nSeg = Math.max(2, Math.min(28, Math.floor(dist / step)));
    for (let i = 0; i < nSeg; i++) {
      const t0 = (i + 0.10) / nSeg;
      const t1 = Math.min(0.95, t0 + dashFrac / nSeg);
      v.addCylinder({
        start: { x: p1.x + dx * t0, y: p1.y + dy * t0, z: p1.z + dz * t0 },
        end:   { x: p1.x + dx * t1, y: p1.y + dy * t1, z: p1.z + dz * t1 },
        radius,
        color,
        fromCap: 2,
        toCap: 2,
        alpha,
      });
    }
    // Tiny glowing anchor bead on the contacted glue atom
    v.addSphere({
      center: { x: p2.x, y: p2.y, z: p2.z },
      radius: radius * 2.2,
      color,
      alpha,
    });
  };

  // Deduplicate residues by (chain, resi), preferring focused mutation or strongest escape at each site
  const bySite = new Map();
  for (const r of dmsData.rows) {
    const sk = `${r.chain}:${r.resi}`;
    const prev = bySite.get(sk);
    const isFocused = rowKey(r) === slot.dmsFocusKey;
    if (!prev || isFocused || (!prev.is_escape && r.is_escape) || (prev.is_escape === r.is_escape && (r.exp_score || 0) > (prev.exp_score || 0))) {
      if (!prev || rowKey(prev) !== slot.dmsFocusKey) {
        bySite.set(sk, r);
      }
    }
  }

  const hasFocus = Boolean(slot.dmsFocusKey);
  const nearResisB = [];
  const nearResisC = [];
  let focusedSite = null;

  // 3. Sculpted Molecular Escape Clouds (VDW) + Bold Atomic Sidechains + Crisp Laser Contact Dashes + Callout Tags
  for (const r of bySite.values()) {
    const isFocused = rowKey(r) === slot.dmsFocusKey;
    if (isFocused) focusedSite = r;

    const pair = nearestAtomPairToGlue(slot.model, r.chain, r.resi);
    if (!pair) continue;

    if (pair.dist <= 11.5) {
      if (r.chain === "B") nearResisB.push(r.resi);
      else nearResisC.push(r.resi);
    }

    const esc = Boolean(r.is_escape);
    const mainHex = esc ? "#E11D48" : "#059669";
    const glowHex = esc ? "#F43F5E" : "#10B981";
    const dimmed = hasFocus && !isFocused;

    // Bold atomic sidechain sticks + core spheres
    v.setStyle(
      { chain: r.chain, resi: r.resi },
      {
        cartoon: { color: mainHex, opacity: dimmed ? 0.35 : 0.96, thickness: 0.48 },
        stick: { radius: isFocused ? 0.30 : 0.23, color: mainHex, opacity: dimmed ? 0.35 : 1.0 },
        sphere: { scale: isFocused ? 0.30 : 0.23, color: mainHex, opacity: dimmed ? 0.35 : 0.96 },
      }
    );

    // Sculpted translucent crystal molecular surface cloud hugging the EXACT mutant residue!
    if (!dimmed) {
      v.addSurface(
        $3Dmol.SurfaceType.VDW,
        { opacity: isFocused ? 0.44 : (esc ? 0.34 : 0.28), color: glowHex },
        { chain: r.chain, resi: r.resi }
      );
    }

    // Crisp 3D Laser-Dash Contact / Distance Vector directly into the nearest Glue atom!
    if (isFocused || (esc && pair.dist <= 10.5) || (!hasFocus && pair.dist <= 7.5)) {
      addLaserDashes(
        pair.resAtom,
        pair.glueAtom,
        mainHex,
        isFocused ? 0.14 : 0.10,
        dimmed ? 0.25 : 0.95
      );
    }

    // Crisp Floating 3D Callout Tag (offset slightly upward so it never blocks the sidechain/laser!)
    const showLabel = isFocused || (!hasFocus && (bySite.size <= 7 || esc));
    if (showLabel) {
      const shortName = shortMutName(r.mutation);
      let badgeText = shortName;
      if (isFocused) {
        const ddgBit = Number.isFinite(r.ddG_3body) && r.ddG_3body !== 0
          ? ` · ${r.ddG_3body > 0 ? "+" : ""}${r.ddG_3body.toFixed(1)}`
          : "";
        badgeText = `${shortName}${ddgBit} · ${pair.dist.toFixed(1)}Å`;
      } else if (esc && Number.isFinite(r.ddG_3body) && r.ddG_3body > 2.0) {
        badgeText = `${shortName} +${r.ddG_3body.toFixed(1)}`;
      }
      v.addLabel(badgeText, {
        position: { x: pair.center.x, y: pair.center.y + 1.8, z: pair.center.z },
        font: "JetBrains Mono, monospace",
        fontSize: isFocused ? 13 : 11.5,
        fontColor: isFocused ? "#FFFFFF" : (esc ? "#BE123C" : "#047857"),
        backgroundColor: isFocused ? mainHex : "#FFFFFF",
        backgroundOpacity: isFocused ? 0.95 : 0.92,
        borderColor: mainHex,
        borderThickness: isFocused ? 1.5 : 1.3,
        borderOpacity: 0.95,
        inFront: true,
        showBackground: true,
      });
    }
  }

  // 4. Silky Smooth Camera Zoom straight onto the Ternary Glue Interface (or Focused Hotspot!)
  if (animateZoom) {
    const dur = 750;
    if (focusedSite) {
      v.zoomTo(
        {
          or: [
            { chain: "L" },
            { chain: focusedSite.chain, resi: focusedSite.resi },
          ],
        },
        dur
      );
      setTimeout(() => { if (slot.viewer && slot.dmsOpen) { v.zoom(0.78, 240); v.render(); } }, dur + 20);
    } else {
      const orClauses = [{ chain: "L" }];
      if (nearResisB.length) orClauses.push({ chain: "B", resi: nearResisB });
      if (nearResisC.length) orClauses.push({ chain: "C", resi: nearResisC });
      v.zoomTo({ or: orClauses }, dur);
      setTimeout(() => { if (slot.viewer && slot.dmsOpen) { v.zoom(0.76, 240); v.render(); } }, dur + 20);
    }
  }

  v.render();
}

function exitDmsOverlay3D(slot, prot, activeGlue, nSlots) {
  const v = slot.viewer;
  if (!v || !slot.model) return;
  v.removeAllShapes();
  v.removeAllLabels();
  applyStyle(slot, prot, activeGlue, false);
  v.zoomTo({}, 700);
  setTimeout(() => {
    if (slot.viewer && !slot.dmsOpen) {
      v.zoom(nSlots === 3 ? 0.62 : nSlots === 4 ? 0.70 : 0.76, 220);
      v.render();
    }
  }, 720);
}

function applyStyle(slot, prot, activeGlue, duringAnim = false) {
  const v = slot.viewer;
  if (!v || !slot.model) return;
  v.removeAllSurfaces();
  v.setStyle({}, {});

  if (!activeGlue) {
    v.removeAllShapes();
    v.removeAllLabels();
    // Single protein mode
    if (slot.rep === "ribbon") {
      v.setStyle({ hetflag: false }, { cartoon: { color: prot.color, thickness: 0.36 } });
    } else if (slot.rep === "cloud") {
      v.setStyle({ hetflag: false }, { cartoon: { color: prot.color, opacity: 0.0 } });
      v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.92, color: prot.color }, { hetflag: false });
    } else if (slot.rep === "ss") {
      v.setStyle({ hetflag: false }, {
        cartoon: {
          colorfunc: (a) => (a.ss === "h" ? "#289A84" : a.ss === "s" ? "#EB653B" : "#94A3B8"),
          thickness: 0.36,
        },
      });
    } else if (slot.rep === "atoms") {
      v.setStyle({ hetflag: false }, { stick: { radius: 0.13, colorscheme: "Jmol" } });
    }
    v.render();
    return;
  }

  // If DMS mode is currently active and we're not animating, keep the 3D DMS visualizer intact
  if (slot.dmsOpen && !duringAnim) {
    const dmsData = activeGlue.dms_override || (!activeGlue.is_discovery ? getDmsSummary(slot.id) : null);
    if (dmsData) {
      renderDmsOverlay3D(slot, prot, activeGlue, dmsData, false);
      return;
    }
  }

  // Ternary complex mode: E3 (Chain B, top), Target (Chain C, bottom), Holo E2 (Chain E, slate), Glue (Chain L, gold)
  const e3Color = E3_COLORS[activeGlue.e3] || "#EB653B";
  const tgtColor = prot.color;

  if (slot.rep === "cloud" && !duringAnim) {
    v.setStyle({ chain: "B" }, { cartoon: { color: e3Color, opacity: 0.0 } });
    v.setStyle({ chain: "C" }, { cartoon: { color: tgtColor, opacity: 0.0 } });
    v.setStyle({ chain: "E" }, { cartoon: { color: "#475569", opacity: 0.0 } });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.90, color: e3Color }, { chain: "B" });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.90, color: tgtColor }, { chain: "C" });
    v.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.78, color: "#475569" }, { chain: "E" });
  } else if (slot.rep === "ss") {
    v.setStyle({ chain: ["B", "C", "E"] }, {
      cartoon: {
        colorfunc: (a) => (a.ss === "h" ? "#289A84" : a.ss === "s" ? "#EB653B" : "#94A3B8"),
        thickness: 0.36,
      },
    });
  } else if (slot.rep === "atoms") {
    v.setStyle({ chain: "B" }, { stick: { radius: 0.12, color: e3Color } });
    v.setStyle({ chain: "C" }, { stick: { radius: 0.12, color: tgtColor } });
    v.setStyle({ chain: "E" }, { stick: { radius: 0.12, color: "#475569" } });
  } else {
    v.setStyle({ chain: "B" }, { cartoon: { color: e3Color, thickness: 0.36 } });
    v.setStyle({ chain: "C" }, { cartoon: { color: tgtColor, thickness: 0.36 } });
    v.setStyle({ chain: "E" }, { cartoon: { color: "#475569", thickness: 0.34 } });
  }

  // Glue always pops vividly in solar gold/amber ball-and-stick at center!
  v.setStyle({ chain: "L" }, {
    stick: { radius: 0.28, colorscheme: "orangeCarbon" },
    sphere: { scale: 0.34, colorscheme: "orangeCarbon" },
  });
  v.setStyle({ resn: "ZN" }, { sphere: { radius: 0.9, color: "#8B5CB0" } });
  v.render();
}

function startSpinLoop() {
  if (state.rafId) cancelAnimationFrame(state.rafId);
  const tick = () => {
    for (const s of state.slots) {
      if (s.viewer && s.spinning && !s.dragging && !s.animating) {
        s.viewer.rotate(s.dmsOpen ? 0.11 : 0.30, "y");
      }
    }
    state.rafId = requestAnimationFrame(tick);
  };
  state.rafId = requestAnimationFrame(tick);
}

window.addEventListener("DOMContentLoaded", init);
