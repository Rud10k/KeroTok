/* KeroTok 3.9.0 - custom font, falling effect, profile phrases, settings backup, update check */

/* ---------- custom font ---------- */
let ktFontLoaded = "";
let ktFontFace = null;
function ktApplyFont() {
  const data = settings.customFontData || "";
  if (data === ktFontLoaded) return;
  ktFontLoaded = data;
  const root = document.documentElement;
  if (ktFontFace) { document.fonts.delete(ktFontFace); ktFontFace = null; }
  root.classList.remove("kt-custom-font");
  root.style.removeProperty("--kt-font");
  if (!data) return;
  try {
    const bin = atob(data.split(",")[1]);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const face = new FontFace("KT Custom", bytes.buffer);
    face.load().then(() => {
      if (ktFontLoaded !== data) return;
      ktFontFace = face;
      document.fonts.add(face);
      root.style.setProperty("--kt-font", "'KT Custom', 'TikTok Sans', sans-serif");
      root.classList.add("kt-custom-font");
    }).catch(() => showQuickStatusToast("Font failed", "That file is not a valid font."));
  } catch (_) {
    showQuickStatusToast("Font failed", "That file is not a valid font.");
  }
}

/* ---------- falling effect (never drawn over a video) ---------- */
const KT_FALL_TYPES = { snow: "❄", hearts: "♥", leaves: "🍂", stars: "★" };
let ktFallCanvas = null;
let ktFallFrame = 0;
let ktFlakes = [];
function ktApplyFalling() {
  if (!settings.fallingEnabled) {
    cancelAnimationFrame(ktFallFrame);
    if (ktFallCanvas) ktFallCanvas.remove();
    ktFallCanvas = null;
    return;
  }
  if (ktFallCanvas || !document.body) return;
  ktFallCanvas = ktEl("canvas", { id: "kt-falling" });
  document.body.appendChild(ktFallCanvas);
  const ctx = ktFallCanvas.getContext("2d");
  ktFlakes = Array.from({ length: 45 }, () => ({
    x: Math.random(), y: Math.random(), size: 10 + Math.random() * 12,
    speed: 30 + Math.random() * 50, phase: Math.random() * 6.3
  }));
  let last = performance.now();
  const draw = (now) => {
    if (!ktFallCanvas) return;
    const w = window.innerWidth, h = window.innerHeight;
    if (ktFallCanvas.width !== w || ktFallCanvas.height !== h) {
      ktFallCanvas.width = w;
      ktFallCanvas.height = h;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = settings.fallingType === "hearts" ? getEffectiveAccent(settings)
      : settings.fallingType === "stars" ? "#ffd84d" : "#bfe3ff";
    ktFlakes.forEach((f) => {
      f.y += (f.speed * dt) / h;
      if (f.y > 1.05) { f.y = -0.05; f.x = Math.random(); }
      ctx.font = `${f.size}px sans-serif`;
      ctx.fillText(KT_FALL_TYPES[settings.fallingType] || KT_FALL_TYPES.snow,
        f.x * w + Math.sin(now / 1200 + f.phase) * 15, f.y * h);
    });
    document.querySelectorAll("video:not(#kt-bg-video)").forEach((v) => {
      const r = v.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) ctx.clearRect(r.left, r.top, r.width, r.height);
    });
    ktFallFrame = requestAnimationFrame(draw);
  };
  ktFallFrame = requestAnimationFrame(draw);
}

/* ---------- profile phrase shown on your saved profile pages (only you see it) ---------- */
function ktApplyPhrase() {
  const m = location.pathname.match(/^\/@([^/?#]+)\/?$/);
  const text = m ? (settings.profilePhrases || {})[decodeURIComponent(m[1]).toLowerCase()] : "";
  let tag = document.getElementById("kt-phrase");
  const anchor = document.querySelector('[data-e2e="user-bio"]');
  if (!text || !anchor) { if (tag) tag.remove(); return; }
  if (!tag) tag = ktEl("div", { id: "kt-phrase" });
  if (tag.textContent !== text) tag.textContent = text;
  if (anchor.nextElementSibling !== tag) anchor.insertAdjacentElement("afterend", tag);
}

/* ---------- settings backup (never includes saved logins) ---------- */
const KT_NO_BACKUP = ["customBgVideo", "remoteNotice", "dismissedNoticeKey"];
function ktExportSettings() {
  chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
    const out = {};
    Object.keys(DEFAULT_SETTINGS).forEach((k) => { if (!KT_NO_BACKUP.includes(k)) out[k] = items[k]; });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
    a.download = "kerotok-settings.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
}

async function ktImportSettings(file) {
  try {
    const data = JSON.parse(await file.text());
    const patch = {};
    Object.keys(DEFAULT_SETTINGS).forEach((k) => {
      const def = DEFAULT_SETTINGS[k], val = data[k];
      if (KT_NO_BACKUP.includes(k) || val === undefined) return;
      if (def === null ? typeof val === "object" : typeof val === typeof def && Array.isArray(val) === Array.isArray(def)) patch[k] = val;
    });
    if (!Object.keys(patch).length) throw new Error("empty");
    ktSave(patch);
    showQuickStatusToast("Settings loaded", "Your KeroTok settings are back.");
  } catch (_) {
    showQuickStatusToast("Import failed", "Pick a KeroTok settings file.");
  }
}

function ktFileButton(label, accept, onFile) {
  const input = ktEl("input", { type: "file", accept, hidden: "" });
  input.addEventListener("change", () => {
    const file = input.files[0];
    input.value = "";
    if (file) onFile(file);
  });
  const btn = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: label });
  btn.addEventListener("click", () => input.click());
  return ktEl("div", { class: "kt-btn-row" }, [btn, input]);
}

function ktExtraGroups() {
  const fontUp = ktFileButton("Upload font", ".ttf,.otf,.woff,.woff2", (file) => {
    if (file.size > 3000000) return showQuickStatusToast("Font too big", "Maximum is 3 MB.");
    const reader = new FileReader();
    reader.onload = () => ktSave({ customFontData: reader.result, customFontName: file.name });
    reader.readAsDataURL(file);
  });
  const fontReset = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Default font" });
  fontReset.addEventListener("click", () => ktSave({ customFontData: "", customFontName: "" }));
  fontUp.appendChild(fontReset);

  const type = ktEl("select", { class: "kt-input", "aria-label": "Falling shape" },
    Object.keys(KT_FALL_TYPES).map((k) => ktEl("option", { value: k, text: k })));
  type.value = settings.fallingType;
  type.addEventListener("change", () => ktSave({ fallingType: type.value }));

  const save = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Save to file" });
  save.addEventListener("click", ktExportSettings);
  const load = ktFileButton("Load from file", ".json", ktImportSettings);
  load.prepend(save);

  return [
    ktGroup("extras", "Font & falling effect", [fontUp, ktToggleRow("fallingEnabled", "Falling effect"), type]),
    ktGroup("backup", "Save my settings", [ktHint("Changes save automatically. Use a file to keep them after reinstalling."), load])
  ];
}

/* ---------- update check: an unpacked extension cannot replace its own files ---------- */
const KT_REPO = "https://github.com/Rud10k/KeroTok";
const KT_REMOTE_MANIFEST = "https://raw.githubusercontent.com/Rud10k/KeroTok/main/manifest.json";

function ktIsNewer(remote, local) {
  const a = String(remote).split(".").map(Number), b = String(local).split(".").map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return false;
}

function ktShowUpdateCard(version) {
  if (document.getElementById("kt-oldver")) return;
  const update = ktEl("button", { type: "button", class: "kt-oldver-go", text: "update" });
  update.addEventListener("click", () => window.open(`${KT_REPO}/archive/refs/heads/main.zip`, "_blank", "noopener"));
  const close = ktEl("button", { type: "button", class: "kt-oldver-x", title: "Later", text: "×" });
  const card = ktEl("div", { id: "kt-oldver" }, [ktEl("span", { text: `you at the old version (new: ${version})` }), update, close]);
  close.addEventListener("click", () => {
    card.remove();
    document.documentElement.classList.remove("kt-outdated");
  });
  document.body.appendChild(card);
  document.documentElement.classList.add("kt-outdated");
}

async function ktCheckVersion() {
  try {
    const res = await fetch(`${KT_REMOTE_MANIFEST}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const { version } = await res.json();
    if (ktIsNewer(version, chrome.runtime.getManifest().version)) ktShowUpdateCard(version);
  } catch (_) {}
}

function ktApplyExtras() {
  ktApplyFont();
  ktApplyFalling();
  ktApplyPhrase();
}

setTimeout(ktCheckVersion, 2000);
setInterval(ktCheckVersion, 60 * 60 * 1000);
setInterval(ktApplyPhrase, 1000);
