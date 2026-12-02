const DEFAULT_SETTINGS = {
  editMode: false,
  accentEnabled: false,
  accentColor: "#fe2c55",
  followBounce: true,
  autoScroll: false,
  playbackSpeed: 1,
  cleanView: false,
  cinemaMode: false,
  makeVideoBigger: false,
  fakeVerification: false,
  dockHidden: false,
  hideLive: false,
  hideVideos: false,
  hidePhotos: false,
  buttonPositions: {},
  remoteNotice: {
    active: false,
    version: "3.4.0",
    title: "Time to Update KeroTok!",
    message: "A new version of KeroTok is available with improvements and bug fixes. Download the latest update and reload the extension.",
    url: "https://github.com/Rud10k/KeroTok/releases"
  },
  dismissedNoticeKey: ""
};

const REMOTE_UPDATE_URL = "https://raw.githubusercontent.com/Rud10k/KeroTok/main/update.json";

let settings = { ...DEFAULT_SETTINGS };
let activeDrag = null;

const STICKERS = ["🔥", "😂", "❤️", "😭", "💀", "✨", "👏", "🫡", "💯", "🚀"];

function ensureInterFontInPage() {
  if (document.getElementById("kt-inter-font-link")) return;
  const link = document.createElement("link");
  link.id = "kt-inter-font-link";
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap";
  (document.head || document.documentElement).appendChild(link);
}

function getEffectiveAccent(cfg) {
  const isEnabled = cfg.accentEnabled !== undefined ? Boolean(cfg.accentEnabled) : true;
  if (!isEnabled) return "#fe2c55";
  return cfg.accentColor || "#fe2c55";
}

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

function applyFakeVerification() {
  document.querySelectorAll(".kt-fake-verify-badge").forEach((b) => b.remove());
  if (!settings.fakeVerification) return;

  const targets = document.querySelectorAll(
    '[data-e2e="browse-username"], [data-e2e="video-author-uniqueid"], [data-e2e="user-title"], h1[data-e2e="user-subtitle"], span[data-e2e="comment-username"]'
  );

  targets.forEach((el) => {
    if (!el || el.closest("#kt-dock") || el.closest("#kt-update-backdrop")) return;
    if (el.querySelector(".kt-fake-verify-badge")) return;
    const badge = document.createElement("span");
    badge.className = "kt-fake-verify-badge";
    badge.title = "Verified (KeroTok Fake Verification)";
    badge.textContent = "✓";
    el.appendChild(badge);
  });
}

function classifyFeedItems() {
  const candidates = document.querySelectorAll(
    'article, [data-e2e="recommend-list-item-container"], [data-e2e="user-post-item"], div[class*="DivItemContainer"], div[class*="DivVideoFeedItem"], div[class*="DivFeedItem"]'
  );

  candidates.forEach((card) => {
    if (card.closest("#kt-dock") || card.closest("#kt-update-backdrop")) return;
    card.classList.remove("kt-is-live", "kt-is-video", "kt-is-photo");

    const hasLiveBadge = Boolean(
      card.querySelector('[data-e2e="live-badge"], a[href*="/live"], span[class*="Live" i], div[class*="LiveBadge" i]')
    );
    const hasPhotoBadge = Boolean(
      card.querySelector('[data-e2e="photo-mode-badge"], div[class*="PhotoMode" i], span[class*="Photo" i]')
    );
    const hasVideo = Boolean(card.querySelector("video"));
    const imgs = Array.from(card.querySelectorAll("img"));
    const hasLargePhoto = imgs.some((img) => {
      if (img.closest('[data-e2e="comment-list"]')) return false;
      const r = img.getBoundingClientRect();
      return r.width >= 160 && r.height >= 160;
    });

    if (hasLiveBadge) {
      card.classList.add("kt-is-live");
    } else if (hasPhotoBadge || (!hasVideo && hasLargePhoto)) {
      card.classList.add("kt-is-photo");
    } else if (hasVideo) {
      card.classList.add("kt-is-video");
    }
  });
}

function applySettings(next) {
  settings = {
    ...settings,
    ...(next || {}),
    remoteNotice: {
      ...DEFAULT_SETTINGS.remoteNotice,
      ...(settings.remoteNotice || {}),
      ...((next && next.remoteNotice) || {})
    }
  };

  const activeAccent = getEffectiveAccent(settings);
  const root = document.documentElement;
  root.classList.add("kt-active");
  root.style.setProperty("--kt-accent", activeAccent);
  root.style.setProperty("--kt-accent-glow", hexToRgba(activeAccent, 0.45));

  root.classList.toggle("kt-edit-mode", Boolean(settings.editMode));
  root.classList.toggle("kt-clean-view", Boolean(settings.cleanView));
  root.classList.toggle("kt-cinema-mode", Boolean(settings.cinemaMode));
  root.classList.toggle("kt-big-video", Boolean(settings.makeVideoBigger));
  root.classList.toggle("kt-dock-hidden", Boolean(settings.dockHidden));
  root.classList.toggle("kt-hide-live", Boolean(settings.hideLive));
  root.classList.toggle("kt-hide-videos", Boolean(settings.hideVideos));
  root.classList.toggle("kt-hide-photos", Boolean(settings.hidePhotos));

  if (!settings.editMode && activeDrag) {
    finishDrag(false);
  }

  classifyFeedItems();
  applyPlaybackSpeed();
  applyAccentToButtons(activeAccent);
  applyFakeVerification();
  applySavedPositions();
  updateDockUI();
  renderUpdateModal();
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

function applyAccentToButtons(activeAccent) {
  const color = activeAccent || getEffectiveAccent(settings);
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
      btn.style.setProperty("border-color", color, "important");
    }
  });
}

function getStableButtonKey(btn) {
  if (btn.dataset.ktKey) return btn.dataset.ktKey;
  const e2e = (btn.getAttribute("data-e2e") || "").trim();
  const aria = (btn.getAttribute("aria-label") || "").trim();
  const txt = (btn.innerText || "").trim().replace(/\s+/g, "_").slice(0, 24);
  const base = e2e || aria || txt || "btn";
  const allMatching = Array.from(document.querySelectorAll("button")).filter((b) => {
    const bE2e = (b.getAttribute("data-e2e") || "").trim();
    const bAria = (b.getAttribute("aria-label") || "").trim();
    const bTxt = (b.innerText || "").trim().replace(/\s+/g, "_").slice(0, 24);
    return (bE2e || bAria || bTxt || "btn") === base;
  });
  const indexAmongSame = Math.max(0, allMatching.indexOf(btn));
  const key = `kt_${base}_${indexAmongSame}`;
  btn.dataset.ktKey = key;
  return key;
}

function ensureFixedForDrag(btn, rect) {
  const w = Math.max(24, Math.round(rect.width));
  const h = Math.max(24, Math.round(rect.height));
  btn.style.setProperty("position", "fixed", "important");
  btn.style.setProperty("left", `${Math.round(rect.left)}px`, "important");
  btn.style.setProperty("top", `${Math.round(rect.top)}px`, "important");
  btn.style.setProperty("width", `${w}px`, "important");
  btn.style.setProperty("min-width", `${w}px`, "important");
  btn.style.setProperty("height", `${h}px`, "important");
  btn.style.setProperty("margin", "0px", "important");
  btn.style.setProperty("transform", "none", "important");
  btn.style.setProperty("z-index", "999990", "important");
}

function registerDraggableButtons() {
  document.querySelectorAll("button").forEach((btn) => {
    if (btn.closest("#kt-dock") || btn.closest("#kt-comment-bar") || btn.closest("#kt-update-backdrop")) return;
    getStableButtonKey(btn);
    btn.classList.add("kt-draggable-btn");

    if (!btn.dataset.ktDragBound) {
      btn.dataset.ktDragBound = "1";

      btn.addEventListener(
        "pointerdown",
        (e) => {
          if (!settings.editMode || e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();

          const rect = btn.getBoundingClientRect();
          ensureFixedForDrag(btn, rect);
          btn.classList.add("kt-dragging-active");

          activeDrag = {
            el: btn,
            startX: e.clientX,
            startY: e.clientY,
            offsetX: e.clientX - rect.left,
            offsetY: e.clientY - rect.top,
            moved: false
          };

          try {
            btn.setPointerCapture(e.pointerId);
          } catch (_) {}
        },
        true
      );

      btn.addEventListener(
        "click",
        (e) => {
          if (settings.editMode || btn.dataset.ktJustDragged === "1") {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
          }
        },
        true
      );
    }
  });

  applySavedPositions();
}

function finishDrag(shouldSave = true) {
  if (!activeDrag) return;
  const { el, moved } = activeDrag;
  el.classList.remove("kt-dragging-active");

  if (moved && shouldSave) {
    const key = getStableButtonKey(el);
    const left = parseFloat(el.style.left);
    const top = parseFloat(el.style.top);
    if (key && !Number.isNaN(left) && !Number.isNaN(top)) {
      settings.buttonPositions = {
        ...(settings.buttonPositions || {}),
        [key]: { left, top }
      };
      chrome.storage.local.set({ buttonPositions: settings.buttonPositions });
    }
    el.dataset.ktJustDragged = "1";
    setTimeout(() => {
      delete el.dataset.ktJustDragged;
    }, 180);
  }
  activeDrag = null;
}

document.addEventListener(
  "pointermove",
  (e) => {
    if (!activeDrag || !settings.editMode) return;
    const dx = Math.abs(e.clientX - activeDrag.startX);
    const dy = Math.abs(e.clientY - activeDrag.startY);
    if (dx > 3 || dy > 3) {
      activeDrag.moved = true;
    }
    if (!activeDrag.moved) return;

    e.preventDefault();
    const maxX = Math.max(0, window.innerWidth - activeDrag.el.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - activeDrag.el.offsetHeight);
    const nextLeft = Math.min(maxX, Math.max(0, e.clientX - activeDrag.offsetX));
    const nextTop = Math.min(maxY, Math.max(0, e.clientY - activeDrag.offsetY));

    activeDrag.el.style.setProperty("left", `${Math.round(nextLeft)}px`, "important");
    activeDrag.el.style.setProperty("top", `${Math.round(nextTop)}px`, "important");
  },
  true
);

document.addEventListener(
  "pointerup",
  () => {
    if (activeDrag) finishDrag(true);
  },
  true
);

document.addEventListener(
  "pointercancel",
  () => {
    if (activeDrag) finishDrag(false);
  },
  true
);

function applySavedPositions() {
  const posMap = settings.buttonPositions || {};
  document.querySelectorAll("button").forEach((btn) => {
    if (btn.closest("#kt-dock") || btn.closest("#kt-comment-bar") || btn.closest("#kt-update-backdrop")) return;
    const key = getStableButtonKey(btn);
    const pos = posMap[key];
    if (pos && typeof pos.left === "number" && typeof pos.top === "number") {
      const rect = btn.getBoundingClientRect();
      ensureFixedForDrag(btn, rect);
      btn.style.setProperty("left", `${Math.round(pos.left)}px`, "important");
      btn.style.setProperty("top", `${Math.round(pos.top)}px`, "important");
    }
  });
}

function resetButtonPositions() {
  settings.buttonPositions = {};
  chrome.storage.local.set({ buttonPositions: {} });
  document.querySelectorAll("button[data-kt-key]").forEach((btn) => {
    [
      "position",
      "left",
      "top",
      "width",
      "min-width",
      "height",
      "margin",
      "transform",
      "z-index"
    ].forEach((prop) => btn.style.removeProperty(prop));
  });
}

document.addEventListener(
  "click",
  (e) => {
    if (!settings.followBounce || settings.editMode) return;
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

function pickActiveVideoElement() {
  const videos = Array.from(document.querySelectorAll("video"));
  if (!videos.length) return null;
  let best = videos[0];
  let bestArea = 0;
  videos.forEach((v) => {
    const r = v.getBoundingClientRect();
    const area = Math.max(0, r.width) * Math.max(0, r.height);
    if (!v.paused || area > bestArea) {
      bestArea = area;
      best = v;
    }
  });
  return best;
}

function extractVideoMediaUrl(videoEl) {
  if (!videoEl) return "";
  if (videoEl.currentSrc && !videoEl.currentSrc.startsWith("blob:")) {
    return videoEl.currentSrc;
  }
  if (videoEl.src && !videoEl.src.startsWith("blob:")) {
    return videoEl.src;
  }
  const sourceEl = videoEl.querySelector("source[src]");
  if (sourceEl && sourceEl.src && !sourceEl.src.startsWith("blob:")) {
    return sourceEl.src;
  }
  const scripts = Array.from(document.querySelectorAll("script"));
  for (const sc of scripts) {
    const text = sc.textContent || "";
    if (!text.includes("playAddr")) continue;
    const matches = text.match(/"playAddr"\s*:\s*"([^"]+)"/g) || [];
    for (const m of matches) {
      const raw = m.replace(/^"playAddr"\s*:\s*"/, "").replace(/"$/, "");
      const decoded = raw.replace(/\\u002F/gi, "/").replace(/\\\//g, "/");
      if (decoded.startsWith("http") && !decoded.includes("watermark=1")) {
        return decoded;
      }
    }
  }
  return videoEl.currentSrc || videoEl.src || "";
}

async function downloadCurrentVideoNoWatermark() {
  const videoEl = pickActiveVideoElement();
  const mediaUrl = extractVideoMediaUrl(videoEl);

  if (!mediaUrl || mediaUrl.startsWith("blob:")) {
    alert(
      "KeroTok: TikTok currently uses a stream (blob) source. If a direct MP4 URL is unavailable in the browser, use an external no-watermark API or tool."
    );
    return;
  }

  const filename = `kerotok_video_${Date.now()}.mp4`;
  try {
    const res = await fetch(mediaUrl);
    if (!res.ok) throw new Error("Fetch failed");
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
  } catch (_) {
    chrome.runtime.sendMessage({
      type: "DOWNLOAD_DIRECT_MEDIA",
      url: mediaUrl,
      filename
    });
  }
}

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

  container.appendChild(bar);
}

function createDock() {
  if (!document.body || document.getElementById("kt-dock")) return;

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

  const liveBtn = document.createElement("button");
  liveBtn.id = "kt-dock-live";
  liveBtn.type = "button";
  liveBtn.textContent = "Hide LIVE";
  liveBtn.addEventListener("click", () => {
    const next = !settings.hideLive;
    chrome.storage.local.set({ hideLive: next });
    applySettings({ hideLive: next });
  });

  const vidBtn = document.createElement("button");
  vidBtn.id = "kt-dock-vid";
  vidBtn.type = "button";
  vidBtn.textContent = "Hide Videos";
  vidBtn.addEventListener("click", () => {
    const next = !settings.hideVideos;
    chrome.storage.local.set({ hideVideos: next });
    applySettings({ hideVideos: next });
  });

  const photoBtn = document.createElement("button");
  photoBtn.id = "kt-dock-photo";
  photoBtn.type = "button";
  photoBtn.textContent = "Hide Photos";
  photoBtn.addEventListener("click", () => {
    const next = !settings.hidePhotos;
    chrome.storage.local.set({ hidePhotos: next });
    applySettings({ hidePhotos: next });
  });

  const bigVidBtn = document.createElement("button");
  bigVidBtn.id = "kt-dock-big-video";
  bigVidBtn.type = "button";
  bigVidBtn.textContent = "Bigger Video: OFF";
  bigVidBtn.addEventListener("click", () => {
    const next = !settings.makeVideoBigger;
    chrome.storage.local.set({ makeVideoBigger: next });
    applySettings({ makeVideoBigger: next });
  });

  const verifyBtn = document.createElement("button");
  verifyBtn.id = "kt-dock-verify";
  verifyBtn.type = "button";
  verifyBtn.textContent = "Fake Verify: OFF";
  verifyBtn.addEventListener("click", () => {
    const next = !settings.fakeVerification;
    chrome.storage.local.set({ fakeVerification: next });
    applySettings({ fakeVerification: next });
  });

  const dlBtn = document.createElement("button");
  dlBtn.type = "button";
  dlBtn.className = "kt-dl-btn";
  dlBtn.title = "Download video without watermark (when direct stream is available)";
  dlBtn.textContent = "DL No WM";
  dlBtn.addEventListener("click", () => downloadCurrentVideoNoWatermark());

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

  const speedWrap = document.createElement("div");
  speedWrap.className = "kt-speed-wrap";
  const speedLabel = document.createElement("span");
  speedLabel.id = "kt-dock-speed-label";
  speedLabel.textContent = "Speed: 1x";

  const speedSlider = document.createElement("input");
  speedSlider.id = "kt-dock-speed-slider";
  speedSlider.type = "range";
  speedSlider.min = "0.25";
  speedSlider.max = "3";
  speedSlider.step = "0.25";
  speedSlider.value = String(settings.playbackSpeed || 1);
  speedSlider.addEventListener("input", (e) => {
    const nextSpeed = parseFloat(e.target.value) || 1;
    chrome.storage.local.set({ playbackSpeed: nextSpeed });
    applySettings({ playbackSpeed: nextSpeed });
  });

  speedWrap.appendChild(speedLabel);
  speedWrap.appendChild(speedSlider);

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
  dock.appendChild(liveBtn);
  dock.appendChild(vidBtn);
  dock.appendChild(photoBtn);
  dock.appendChild(bigVidBtn);
  dock.appendChild(verifyBtn);
  dock.appendChild(dlBtn);
  dock.appendChild(autoBtn);
  dock.appendChild(cleanBtn);
  dock.appendChild(speedWrap);
  dock.appendChild(resetBtn);
  dock.appendChild(hideBtn);
  document.body.appendChild(dock);
  updateDockUI();
}

function updateDockUI() {
  const dragBtn = document.getElementById("kt-dock-drag");
  const liveBtn = document.getElementById("kt-dock-live");
  const vidBtn = document.getElementById("kt-dock-vid");
  const photoBtn = document.getElementById("kt-dock-photo");
  const bigVidBtn = document.getElementById("kt-dock-big-video");
  const verifyBtn = document.getElementById("kt-dock-verify");
  const autoBtn = document.getElementById("kt-dock-auto");
  const cleanBtn = document.getElementById("kt-dock-clean");
  const speedSlider = document.getElementById("kt-dock-speed-slider");
  const speedLabel = document.getElementById("kt-dock-speed-label");

  if (dragBtn) {
    dragBtn.textContent = settings.editMode ? "UI Edit: ON" : "UI Edit: OFF";
    dragBtn.classList.toggle("active", Boolean(settings.editMode));
  }
  if (liveBtn) {
    liveBtn.textContent = settings.hideLive ? "LIVE: Hidden" : "Hide LIVE";
    liveBtn.classList.toggle("active", Boolean(settings.hideLive));
  }
  if (vidBtn) {
    vidBtn.textContent = settings.hideVideos ? "Videos: Hidden" : "Hide Videos";
    vidBtn.classList.toggle("active", Boolean(settings.hideVideos));
  }
  if (photoBtn) {
    photoBtn.textContent = settings.hidePhotos ? "Photos: Hidden" : "Hide Photos";
    photoBtn.classList.toggle("active", Boolean(settings.hidePhotos));
  }
  if (bigVidBtn) {
    bigVidBtn.textContent = settings.makeVideoBigger ? "Bigger Video: ON" : "Bigger Video: OFF";
    bigVidBtn.classList.toggle("active", Boolean(settings.makeVideoBigger));
  }
  if (verifyBtn) {
    verifyBtn.textContent = settings.fakeVerification ? "Fake Verify: ON" : "Fake Verify: OFF";
    verifyBtn.classList.toggle("active", Boolean(settings.fakeVerification));
  }
  if (autoBtn) {
    autoBtn.textContent = settings.autoScroll ? "Auto Scroll: ON" : "Auto Scroll: OFF";
    autoBtn.classList.toggle("active", Boolean(settings.autoScroll));
  }
  if (cleanBtn) {
    cleanBtn.classList.toggle("active", Boolean(settings.cleanView));
  }
  const spd = parseFloat(settings.playbackSpeed) || 1;
  if (speedSlider) {
    speedSlider.value = String(spd);
  }
  if (speedLabel) {
    speedLabel.textContent = `Speed: ${spd}x`;
  }
}

function renderUpdateModal() {
  if (!document.body) return;
  let backdrop = document.getElementById("kt-update-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "kt-update-backdrop";
    backdrop.innerHTML = `
      <div id="kt-update-modal">
        <button id="kt-update-close-x" type="button" aria-label="Close" title="Close">&times;</button>
        <div id="kt-update-badge">KeroTok Update</div>
        <h2 id="kt-update-title"></h2>
        <p id="kt-update-msg"></p>
        <div id="kt-update-actions">
          <a id="kt-update-go" target="_blank" rel="noopener noreferrer">Download Update</a>
          <button id="kt-update-dismiss" type="button">Dismiss Notice</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const dismissNotice = () => {
      const notice = settings.remoteNotice || {};
      const key = `${notice.version || "v"}::${notice.title || ""}::${notice.message || ""}`;
      settings.dismissedNoticeKey = key;
      chrome.storage.local.set({ dismissedNoticeKey: key });
      backdrop.classList.remove("kt-show");
    };

    backdrop.querySelector("#kt-update-close-x").addEventListener("click", dismissNotice);
    backdrop.querySelector("#kt-update-dismiss").addEventListener("click", dismissNotice);
  }

  const notice = settings.remoteNotice || {};
  const key = `${notice.version || "v"}::${notice.title || ""}::${notice.message || ""}`;
  const shouldShow = Boolean(notice.active) && settings.dismissedNoticeKey !== key;

  if (!shouldShow) {
    backdrop.classList.remove("kt-show");
    return;
  }

  backdrop.querySelector("#kt-update-badge").textContent = notice.version
    ? `KeroTok v${notice.version} • Update`
    : "KeroTok • Update";
  backdrop.querySelector("#kt-update-title").textContent =
    notice.title || "Time to Update KeroTok!";
  backdrop.querySelector("#kt-update-msg").textContent =
    notice.message || "A new version of KeroTok is available. Download the latest update and reload the extension.";

  const goBtn = backdrop.querySelector("#kt-update-go");
  if (notice.url && notice.url.trim()) {
    goBtn.href = notice.url.trim();
    goBtn.style.display = "inline-flex";
  } else {
    goBtn.style.display = "none";
  }

  backdrop.classList.add("kt-show");
}

async function syncRemoteUpdateNotice() {
  try {
    const res = await fetch(`${REMOTE_UPDATE_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const remote = await res.json();
    if (!remote || typeof remote !== "object") return;

    applySettings({
      remoteNotice: {
        active: Boolean(remote.active),
        version: String(remote.version || ""),
        title: String(remote.title || "Time to Update KeroTok!"),
        message: String(remote.message || ""),
        url: String(remote.url || "https://github.com/Rud10k/KeroTok/releases")
      }
    });
  } catch (_) {}
}

function initKeroTok() {
  ensureInterFontInPage();
  chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
    applySettings(items);
    createDock();
    registerDraggableButtons();
    injectCommentBar();
    syncRemoteUpdateNotice();
  });

  if (document.body) {
    const observer = new MutationObserver(() => {
      classifyFeedItems();
      registerDraggableButtons();
      applyAccentToButtons();
      applyPlaybackSpeed();
      applyFakeVerification();
      injectCommentBar();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
}

chrome.runtime.onMessage.addListener((msg) => {
  if (!msg) return;
  if (msg.type === "UPDATE_KEROTOK") {
    applySettings(msg.settings);
  } else if (msg.type === "RESET_KEROTOK_POS") {
    resetButtonPositions();
  } else if (msg.type === "TRIGGER_DL_NO_WM") {
    downloadCurrentVideoNoWatermark();
  } else if (msg.type === "RELOAD_TIKTOK_PAGE") {
    window.location.reload();
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKeroTok, { once: true });
} else {
  initKeroTok();
}
