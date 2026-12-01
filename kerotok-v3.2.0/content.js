const DEFAULT_SETTINGS = {
  editMode: false,
  accentColor: "#fe2c55",
  followBounce: true,
  autoScroll: false,
  playbackSpeed: 1,
  cleanView: false,
  cinemaMode: false,
  dockHidden: false,
  buttonPositions: {},
  customCommentMedia: []
};

let settings = { ...DEFAULT_SETTINGS };
let draggedEl = null;
let dragOffsetX = 0;
let dragOffsetY = 0;
let pendingMedia = null;

const STICKERS = ["🔥", "😂", "❤️", "😭", "💀", "✨", "👏", "🫡", "💯", "🚀"];

function hexToRgba(hex, alpha) {
  const clean = (hex || "#fe2c55").replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) || 254;
  const g = parseInt(clean.substring(2, 4), 16) || 44;
  const b = parseInt(clean.substring(4, 6), 16) || 85;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isTimelineOrVolume(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.tagName === "INPUT" && el.type === "range") return true;
  if (el.closest('[data-e2e="video-progress-bar"]')) return true;
  if (el.closest('div[class*="DivSeekBar"]')) return true;
  if (el.closest('div[class*="DivProgressBar"]')) return true;
  if (el.closest('[class*="Volume" i]')) return true;
  const meta = `${el.getAttribute("data-e2e") || ""} ${el.getAttribute("aria-label") || ""} ${el.className || ""}`.toLowerCase();
  return (
    meta.includes("progress") ||
    meta.includes("seek") ||
    meta.includes("volume") ||
    meta.includes("mute") ||
    meta.includes("gars")
  );
}

function applySettings(next) {
  settings = { ...settings, ...next };
  const root = document.documentElement;
  root.classList.add("kt-active");
  root.style.setProperty("--kt-accent", settings.accentColor);
  root.style.setProperty("--kt-accent-glow", hexToRgba(settings.accentColor, 0.45));

  root.classList.toggle("kt-edit-mode", Boolean(settings.editMode));
  root.classList.toggle("kt-clean-view", Boolean(settings.cleanView));
  root.classList.toggle("kt-cinema-mode", Boolean(settings.cinemaMode));
  root.classList.toggle("kt-dock-hidden", Boolean(settings.dockHidden));

  applyPlaybackSpeed();
  applyAccentToButtons();
  applySavedPositions();
  updateDockUI();
  renderSavedCommentMedia();
}

function applyPlaybackSpeed() {
  const rate = parseFloat(settings.playbackSpeed) || 1;
  document.querySelectorAll("video").forEach((vid) => {
    if (vid.playbackRate !== rate) {
      vid.playbackRate = rate;
    }
    if (settings.autoScroll && !vid.dataset.ktAutoNextBound) {
      vid.dataset.ktAutoNextBound = "1";
      vid.addEventListener("ended", () => {
        if (!settings.autoScroll) return;
        const nextBtn =
          document.querySelector('button[data-e2e="arrow-down"]') ||
          document.querySelector('button[aria-label*="Next" i]');
        if (nextBtn) {
          nextBtn.click();
        } else {
          window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
        }
      });
    }
  });
}

function applyAccentToButtons() {
  document.querySelectorAll("button").forEach((btn) => {
    if (isTimelineOrVolume(btn)) return;
    const e2e = (btn.getAttribute("data-e2e") || "").toLowerCase();
    const txt = (btn.innerText || "").trim().toLowerCase();
    if (
      e2e.includes("follow") ||
      txt === "follow" ||
      txt === "subscribe" ||
      txt === "prenumeruoti" ||
      txt === "sekti"
    ) {
      btn.style.setProperty("border-color", settings.accentColor, "important");
    }
  });
}

function getButtonKey(btn, idx) {
  const e2e = btn.getAttribute("data-e2e");
  const aria = btn.getAttribute("aria-label");
  const txt = (btn.innerText || "").trim().slice(0, 24);
  return `kt_btn_${e2e || aria || txt || "item"}_${idx}`;
}

function registerDraggableButtons() {
  document.querySelectorAll("button").forEach((btn, idx) => {
    if (btn.closest("#kt-dock") || btn.closest("#kt-comment-bar")) return;
    if (!btn.dataset.ktKey) {
      btn.dataset.ktKey = getButtonKey(btn, idx);
    }
    btn.classList.add("kt-draggable-btn");

    if (!btn.dataset.ktDragBound) {
      btn.dataset.ktDragBound = "1";
      btn.addEventListener("mousedown", (e) => {
        if (!settings.editMode || e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();

        const rect = btn.getBoundingClientRect();
        draggedEl = btn;
        dragOffsetX = e.clientX - rect.left;
        dragOffsetY = e.clientY - rect.top;

        btn.style.position = "fixed";
        btn.style.left = `${rect.left}px`;
        btn.style.top = `${rect.top}px`;
        btn.style.zIndex = "999990";
        btn.style.margin = "0";
      });
    }
  });

  applySavedPositions();
}

document.addEventListener("mousemove", (e) => {
  if (!draggedEl || !settings.editMode) return;
  draggedEl.style.left = `${e.clientX - dragOffsetX}px`;
  draggedEl.style.top = `${e.clientY - dragOffsetY}px`;
});

document.addEventListener("mouseup", () => {
  if (!draggedEl) return;
  const key = draggedEl.dataset.ktKey;
  const left = parseFloat(draggedEl.style.left);
  const top = parseFloat(draggedEl.style.top);

  if (key && !Number.isNaN(left) && !Number.isNaN(top)) {
    settings.buttonPositions[key] = { left, top };
    chrome.storage.local.set({ buttonPositions: settings.buttonPositions });
  }
  draggedEl = null;
});

function applySavedPositions() {
  const posMap = settings.buttonPositions || {};
  document.querySelectorAll("button[data-kt-key]").forEach((btn) => {
    const pos = posMap[btn.dataset.ktKey];
    if (pos) {
      btn.style.position = "fixed";
      btn.style.left = `${pos.left}px`;
      btn.style.top = `${pos.top}px`;
      btn.style.zIndex = "999990";
      btn.style.margin = "0";
    }
  });
}

function resetButtonPositions() {
  settings.buttonPositions = {};
  chrome.storage.local.set({ buttonPositions: {} });
  document.querySelectorAll("button[data-kt-key]").forEach((btn) => {
    btn.style.removeProperty("position");
    btn.style.removeProperty("left");
    btn.style.removeProperty("top");
    btn.style.removeProperty("z-index");
    btn.style.removeProperty("margin");
  });
}

// Follow button hop & bounce back to its place
document.addEventListener(
  "click",
  (e) => {
    if (!settings.followBounce) return;
    const btn = e.target.closest("button");
    if (!btn || isTimelineOrVolume(btn)) return;

    const e2e = (btn.getAttribute("data-e2e") || "").toLowerCase();
    const txt = (btn.innerText || "").trim().toLowerCase();
    const isFollow =
      e2e.includes("follow") ||
      txt === "follow" ||
      txt === "following" ||
      txt === "subscribe" ||
      txt === "subscribed" ||
      txt === "prenumeruoti" ||
      txt === "sekti";

    if (isFollow) {
      btn.classList.remove("kt-follow-bounce");
      void btn.offsetWidth;
      btn.classList.add("kt-follow-bounce");
      setTimeout(() => btn.classList.remove("kt-follow-bounce"), 680);
    }
  },
  true
);

function findCommentInput() {
  return (
    document.querySelector('[data-e2e="comment-input"] [contenteditable="true"]') ||
    document.querySelector('[data-e2e="comment-input"] input') ||
    document.querySelector('[contenteditable="true"][role="textbox"]') ||
    document.querySelector('div[contenteditable="true"]')
  );
}

function insertTextIntoComment(text) {
  const input = findCommentInput();
  if (!input) return false;
  input.focus();

  if (input.tagName === "INPUT" || input.tagName === "TEXTAREA") {
    input.value = `${input.value || ""}${text}`;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  } else {
    document.execCommand("insertText", false, text);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
  return true;
}

function injectCommentBar() {
  const input = findCommentInput();
  if (!input) return;

  const container =
    input.closest('[data-e2e="comment-input"]') ||
    input.parentElement?.parentElement ||
    input.parentElement;
  if (!container || container.querySelector("#kt-comment-bar")) return;

  const bar = document.createElement("div");
  bar.id = "kt-comment-bar";

  STICKERS.forEach((sticker) => {
    const sBtn = document.createElement("button");
    sBtn.type = "button";
    sBtn.className = "kt-sticker-btn";
    sBtn.textContent = sticker;
    sBtn.title = `Insert sticker ${sticker}`;
    sBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      insertTextIntoComment(sticker);
    });
    bar.appendChild(sBtn);
  });

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.style.display = "none";

  const pickBtn = document.createElement("button");
  pickBtn.type = "button";
  pickBtn.className = "kt-action-btn";
  pickBtn.textContent = "+ Photo";
  pickBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingMedia = reader.result;
      renderPendingPreview(bar);
    };
    reader.readAsDataURL(file);
  });

  const postPhotoBtn = document.createElement("button");
  postPhotoBtn.type = "button";
  postPhotoBtn.className = "kt-action-btn";
  postPhotoBtn.style.background = "#2563eb";
  postPhotoBtn.textContent = "Attach to Comment";
  postPhotoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!pendingMedia) {
      fileInput.click();
      return;
    }
    const caption = (input.innerText || input.value || "").trim();
    const entry = {
      id: Date.now().toString(),
      imageData: pendingMedia,
      caption,
      createdAt: new Date().toLocaleTimeString()
    };
    settings.customCommentMedia = [entry, ...(settings.customCommentMedia || [])].slice(0, 25);
    chrome.storage.local.set({ customCommentMedia: settings.customCommentMedia });
    pendingMedia = null;
    fileInput.value = "";
    const prev = bar.querySelector(".kt-pending-box");
    if (prev) prev.remove();
    renderSavedCommentMedia();
  });

  bar.appendChild(pickBtn);
  bar.appendChild(postPhotoBtn);
  bar.appendChild(fileInput);
  container.appendChild(bar);
}

function renderPendingPreview(bar) {
  const existing = bar.querySelector(".kt-pending-box");
  if (existing) existing.remove();
  if (!pendingMedia) return;

  const box = document.createElement("div");
  box.className = "kt-pending-box kt-media-card";
  box.style.width = "100%";

  const img = document.createElement("img");
  img.src = pendingMedia;

  const rem = document.createElement("button");
  rem.type = "button";
  rem.textContent = "Remove";
  rem.addEventListener("click", () => {
    pendingMedia = null;
    box.remove();
  });

  box.appendChild(img);
  box.appendChild(rem);
  bar.appendChild(box);
}

function renderSavedCommentMedia() {
  const listContainer =
    document.querySelector('[data-e2e="comment-list"]') ||
    document.querySelector('div[class*="DivCommentListContainer"]');
  if (!listContainer) return;

  let feedBox = document.getElementById("kt-comment-media-list");
  if (!feedBox) {
    feedBox = document.createElement("div");
    feedBox.id = "kt-comment-media-list";
    listContainer.prepend(feedBox);
  }

  feedBox.innerHTML = "";
  (settings.customCommentMedia || []).forEach((item) => {
    const card = document.createElement("div");
    card.className = "kt-media-card";

    const img = document.createElement("img");
    img.src = item.imageData;

    const info = document.createElement("div");
    info.style.fontSize = "12px";
    info.textContent = item.caption ? `${item.caption} (${item.createdAt})` : `Photo (${item.createdAt})`;

    card.appendChild(img);
    card.appendChild(info);
    feedBox.appendChild(card);
  });
}

function createDock() {
  if (document.getElementById("kt-dock")) return;

  const dock = document.createElement("div");
  dock.id = "kt-dock";

  const brand = document.createElement("span");
  brand.className = "kt-brand";
  brand.textContent = "KeroTok";

  const dragBtn = document.createElement("button");
  dragBtn.id = "kt-dock-drag";
  dragBtn.type = "button";
  dragBtn.textContent = "UI Edit: OFF";
  dragBtn.addEventListener("click", () => {
    const next = !settings.editMode;
    chrome.storage.local.set({ editMode: next });
    applySettings({ editMode: next });
  });

  const autoBtn = document.createElement("button");
  autoBtn.id = "kt-dock-auto";
  autoBtn.type = "button";
  autoBtn.textContent = "Auto Scroll: OFF";
  autoBtn.addEventListener("click", () => {
    const next = !settings.autoScroll;
    chrome.storage.local.set({ autoScroll: next });
    applySettings({ autoScroll: next });
  });

  const cleanBtn = document.createElement("button");
  cleanBtn.id = "kt-dock-clean";
  cleanBtn.type = "button";
  cleanBtn.textContent = "Clean View";
  cleanBtn.addEventListener("click", () => {
    const next = !settings.cleanView;
    chrome.storage.local.set({ cleanView: next });
    applySettings({ cleanView: next });
  });

  const speedSelect = document.createElement("select");
  speedSelect.id = "kt-dock-speed";
  speedSelect.title = "Playback speed";
  [0.5, 1, 1.25, 1.5, 2].forEach((spd) => {
    const opt = document.createElement("option");
    opt.value = String(spd);
    opt.textContent = `${spd}x`;
    speedSelect.appendChild(opt);
  });
  speedSelect.addEventListener("change", (e) => {
    const nextSpeed = parseFloat(e.target.value) || 1;
    chrome.storage.local.set({ playbackSpeed: nextSpeed });
    applySettings({ playbackSpeed: nextSpeed });
  });

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.textContent = "Reset UI";
  resetBtn.addEventListener("click", () => resetButtonPositions());

  const hideBtn = document.createElement("button");
  hideBtn.type = "button";
  hideBtn.className = "kt-hide-btn";
  hideBtn.title = "Hide corner UI (bring back from KeroTok extension icon)";
  hideBtn.textContent = "Hide UI";
  hideBtn.addEventListener("click", () => {
    chrome.storage.local.set({ dockHidden: true });
    applySettings({ dockHidden: true });
  });

  dock.appendChild(brand);
  dock.appendChild(dragBtn);
  dock.appendChild(autoBtn);
  dock.appendChild(cleanBtn);
  dock.appendChild(speedSelect);
  dock.appendChild(resetBtn);
  dock.appendChild(hideBtn);
  document.body.appendChild(dock);
  updateDockUI();
}

function updateDockUI() {
  const dragBtn = document.getElementById("kt-dock-drag");
  const autoBtn = document.getElementById("kt-dock-auto");
  const cleanBtn = document.getElementById("kt-dock-clean");
  const speedSelect = document.getElementById("kt-dock-speed");

  if (dragBtn) {
    dragBtn.textContent = settings.editMode ? "UI Edit: ON" : "UI Edit: OFF";
    dragBtn.classList.toggle("active", Boolean(settings.editMode));
  }
  if (autoBtn) {
    autoBtn.textContent = settings.autoScroll ? "Auto Scroll: ON" : "Auto Scroll: OFF";
    autoBtn.classList.toggle("active", Boolean(settings.autoScroll));
  }
  if (cleanBtn) {
    cleanBtn.classList.toggle("active", Boolean(settings.cleanView));
  }
  if (speedSelect) {
    speedSelect.value = String(settings.playbackSpeed || 1);
  }
}

chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
  applySettings(items);
  createDock();
  registerDraggableButtons();
  injectCommentBar();
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "UPDATE_KEROTOK") {
    applySettings(msg.settings);
  } else if (msg.type === "RESET_KEROTOK_POS") {
    resetButtonPositions();
  }
});

const observer = new MutationObserver(() => {
  registerDraggableButtons();
  applyAccentToButtons();
  applyPlaybackSpeed();
  injectCommentBar();
  renderSavedCommentMedia();
});

observer.observe(document.body, { childList: true, subtree: true });
