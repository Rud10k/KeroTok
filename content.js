const KT_LOGO_DATA_URI = "data:image/png;base64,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";

const DEFAULT_SETTINGS = {
  editMode: false,
  removeMode: false,
  accentEnabled: false,
  accentColor: "#fe2c55",
  followBounce: true,
  searchBounce: true,
  noNumberRounding: false,
  disableAnimations: false,
  autoScroll: false,
  playbackSpeed: 1,
  cleanView: false,
  cinemaMode: false,
  makeVideoBigger: false,
  hideVideoMeta: false,
  dockHidden: false,
  dockMinimized: false,
  dockPos: null,
  dockGroups: { playback: true },
  clockEnabled: true,
  preventTabPause: false,
  dynamicAudio: false,
  hideLive: false,
  hideVideos: false,
  hidePhotos: false,
  customBgEnabled: false,
  customBgUrl: "",
  customTabTitle: "",
  customTabIcon: "",
  buttonPositions: {},
  removedSelectors: [],
  remoteNotice: {
    active: false,
    version: "3.6.0",
    title: "Time to Update KeroTok!",
    message: "A new version of KeroTok is available with improvements and bug fixes. Download the latest update and reload the extension.",
    url: "https://github.com/Rud10k/KeroTok/releases"
  },
  dismissedNoticeKey: ""
};

const REMOTE_UPDATE_URL = "https://raw.githubusercontent.com/Rud10k/KeroTok/main/update.json";

let settings = { ...DEFAULT_SETTINGS };
let activeDrag = null;
let hoveredRemoveEl = null;
let originalTitle = "";
let originalIcons = [];
let clickTimes = [];
let audioCtx = null;
const connectedAudioVideos = new WeakSet();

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
    meta.includes("mute")
  );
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

function applyCustomBackground() {
  const root = document.documentElement;
  const hasBg = Boolean(settings.customBgEnabled && settings.customBgUrl && settings.customBgUrl.trim());
  root.classList.toggle("kt-custom-bg", hasBg);
  if (hasBg) {
    const safeUrl = settings.customBgUrl.trim().replace(/"/g, '%22');
    root.style.setProperty("--kt-custom-bg", `url("${safeUrl}")`);
  } else {
    root.style.setProperty("--kt-custom-bg", "none");
  }
}

function applyCustomTabBranding() {
  if (!originalTitle && document.title) {
    originalTitle = document.title;
  }
  const head = document.head || document.documentElement;
  if (!originalIcons.length && head) {
    const links = Array.from(head.querySelectorAll('link[rel*="icon" i]'));
    originalIcons = links.map((l) => ({ rel: l.rel, href: l.href, type: l.type || "" }));
  }

  const desiredTitle = (settings.customTabTitle || "").trim();
  if (desiredTitle) {
    if (document.title !== desiredTitle) {
      document.title = desiredTitle;
    }
  } else if (originalTitle && document.title !== originalTitle) {
    document.title = originalTitle;
  }

  const desiredIcon = (settings.customTabIcon || "").trim();
  if (head) {
    let customIconLink = document.getElementById("kt-custom-favicon");
    if (desiredIcon) {
      head.querySelectorAll('link[rel*="icon" i]:not(#kt-custom-favicon)').forEach((l) => l.remove());
      if (!customIconLink) {
        customIconLink = document.createElement("link");
        customIconLink.id = "kt-custom-favicon";
        customIconLink.rel = "icon";
        head.appendChild(customIconLink);
      }
      if (customIconLink.href !== desiredIcon) {
        customIconLink.href = desiredIcon;
      }
    } else if (customIconLink) {
      customIconLink.remove();
      originalIcons.forEach((ic) => {
        const l = document.createElement("link");
        l.rel = ic.rel;
        l.href = ic.href;
        if (ic.type) l.type = ic.type;
        head.appendChild(l);
      });
    }
  }
}

function buildElementSelector(el) {
  if (!el || el.nodeType !== 1) return "";
  if (el.id && !el.id.startsWith("kt-")) {
    return `#${CSS.escape(el.id)}`;
  }
  const e2e = el.getAttribute("data-e2e");
  if (e2e) {
    return `[data-e2e="${e2e.replace(/"/g, '\"')}"]`;
  }
  const parts = [];
  let curr = el;
  let depth = 0;
  while (curr && curr.nodeType === 1 && curr !== document.body && depth < 5) {
    let part = curr.tagName.toLowerCase();
    if (curr.id && !curr.id.startsWith("kt-")) {
      part += `#${CSS.escape(curr.id)}`;
      parts.unshift(part);
      break;
    }
    const parent = curr.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter((c) => c.tagName === curr.tagName);
      if (siblings.length > 1) {
        part += `:nth-of-type(${siblings.indexOf(curr) + 1})`;
      }
    }
    parts.unshift(part);
    curr = parent;
    depth += 1;
  }
  return parts.join(" > ");
}

function applyRemovedElements() {
  const list = Array.isArray(settings.removedSelectors) ? settings.removedSelectors : [];
  if (!list.length) return;
  list.forEach((sel) => {
    if (!sel) return;
    try {
      document.querySelectorAll(sel).forEach((el) => {
        if (!el.closest("#kt-dock") && !el.closest("#kt-update-backdrop") && !el.closest("#kt-badge-toast-container")) {
          el.classList.add("kt-user-removed");
        }
      });
    } catch (_) {}
  });
}

function restoreRemovedElements() {
  document.querySelectorAll(".kt-user-removed").forEach((el) => {
    el.classList.remove("kt-user-removed");
  });
}

/* Detect when comments panel is open so corner clock hides automatically until comments close */
function syncCommentsVisibility() {
  const commentPanel =
    document.querySelector('[data-e2e="comment-list"]') ||
    document.querySelector('[data-e2e="comment-input"]') ||
    document.querySelector('div[class*="DivCommentContainer"]') ||
    document.querySelector('div[class*="DivCommentListContainer"]');

  let isOpen = false;
  if (commentPanel) {
    const rect = commentPanel.getBoundingClientRect();
    const cs = window.getComputedStyle(commentPanel);
    isOpen =
      cs.display !== "none" &&
      cs.visibility !== "hidden" &&
      rect.width > 40 &&
      rect.height > 40;
  }
  document.documentElement.classList.toggle("kt-comments-open", isOpen);
}

/* Prevent TikTok from auto-pausing when switching browser tabs */
let lastPlayingVideosBeforeHide = [];

document.addEventListener(
  "visibilitychange",
  (e) => {
    if (!settings.preventTabPause) return;
    if (document.hidden) {
      lastPlayingVideosBeforeHide = Array.from(document.querySelectorAll("video")).filter(
        (v) => !v.paused && !v.ended
      );
      e.stopImmediatePropagation();
      setTimeout(() => {
        lastPlayingVideosBeforeHide.forEach((v) => {
          if (v && v.paused) {
            v.play().catch(() => {});
          }
        });
      }, 80);
    } else {
      lastPlayingVideosBeforeHide = [];
    }
  },
  true
);

window.addEventListener(
  "blur",
  (e) => {
    if (!settings.preventTabPause) return;
    e.stopImmediatePropagation();
  },
  true
);

/* Headphone Dynamic Audio (Web Audio API Spatial + Bass/Clarity Enhancement) */
function applyDynamicAudioToVideos() {
  if (!settings.dynamicAudio) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    document.querySelectorAll("video").forEach((vid) => {
      if (connectedAudioVideos.has(vid)) return;
      try {
        const source = audioCtx.createMediaElementSource(vid);
        const lowShelf = audioCtx.createBiquadFilter();
        lowShelf.type = "lowshelf";
        lowShelf.frequency.value = 110;
        lowShelf.gain.value = 4.5;

        const highShelf = audioCtx.createBiquadFilter();
        highShelf.type = "highshelf";
        highShelf.frequency.value = 6500;
        highShelf.gain.value = 3.5;

        const compressor = audioCtx.createDynamicsCompressor();
        compressor.threshold.value = -20;
        compressor.knee.value = 24;
        compressor.ratio.value = 3.5;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.22;

        source.connect(lowShelf);
        lowShelf.connect(highShelf);
        highShelf.connect(compressor);
        compressor.connect(audioCtx.destination);
        connectedAudioVideos.add(vid);
      } catch (_) {}
    });
  } catch (_) {}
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
  root.classList.toggle("kt-remove-mode", Boolean(settings.removeMode));
  root.classList.toggle("kt-clean-view", Boolean(settings.cleanView));
  root.classList.toggle("kt-cinema-mode", Boolean(settings.cinemaMode));
  root.classList.toggle("kt-big-video", Boolean(settings.makeVideoBigger));
  root.classList.toggle("kt-hide-video-meta", Boolean(settings.hideVideoMeta));
  root.classList.toggle("kt-dock-hidden", Boolean(settings.dockHidden));
  root.classList.toggle("kt-clock-hidden", settings.clockEnabled === false);
  root.classList.toggle("kt-hide-live", Boolean(settings.hideLive));
  root.classList.toggle("kt-hide-videos", Boolean(settings.hideVideos));
  root.classList.toggle("kt-hide-photos", Boolean(settings.hidePhotos));

  if (!settings.removeMode && hoveredRemoveEl) {
    hoveredRemoveEl.classList.remove("kt-removable-hover");
    hoveredRemoveEl = null;
  }

  if (!settings.editMode && activeDrag) {
    finishDrag(false);
  }

  applyCustomBackground();
  applyCustomTabBranding();
  applyRemovedElements();
  classifyFeedItems();
  applyPlaybackSpeed();
  applyDynamicAudioToVideos();
  applyDisableAnimations();
  applyExactNumbers();
  applyAccentToButtons(activeAccent);
  applySavedPositions();
  syncCommentsVisibility();
  syncPageTheme();
  updateDockUI();
  renderUpdateModal();
}

function applyPlaybackSpeed() {
  const rate = parseFloat(settings.playbackSpeed) || 1;
  document.querySelectorAll("video").forEach((vid) => {
    if (vid.playbackRate !== rate) {
      vid.playbackRate = rate;
    }
    if (settings.preventTabPause && !vid.dataset.ktNoPauseBound) {
      vid.dataset.ktNoPauseBound = "1";
      vid.addEventListener("pause", () => {
        if (settings.preventTabPause && document.hidden && !vid.ended) {
          setTimeout(() => {
            if (document.hidden && vid.paused) {
              vid.play().catch(() => {});
            }
          }, 50);
        }
      });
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

function isTikTokRedColor(val) {
  if (!val) return false;
  const v = val.toLowerCase().replace(/\s+/g, "");
  return (
    v.includes("254,44,85") ||
    v.includes("255,44,85") ||
    v.includes("254,42,84") ||
    v.includes("234,40,78") ||
    v.includes("#fe2c55") ||
    v.includes("#ff2c55")
  );
}

function applyAccentToButtons(activeAccent) {
  const color = activeAccent || getEffectiveAccent(settings);
  const enabled = settings.accentEnabled !== undefined ? Boolean(settings.accentEnabled) : true;

  document.querySelectorAll(".kt-accent-bg-target, .kt-accent-text-target").forEach((el) => {
    if (!enabled) {
      el.classList.remove("kt-accent-bg-target", "kt-accent-text-target");
      el.style.removeProperty("background-color");
      el.style.removeProperty("border-color");
      el.style.removeProperty("color");
      el.style.removeProperty("fill");
    }
  });

  if (!enabled) return;

  const navRoots = document.querySelectorAll(
    '[data-e2e="nav-side-bar"], div[class*="DivSideNavContainer"], div[class*="SideNav" i], aside, nav, header'
  );
  navRoots.forEach((nav) => {
    nav.querySelectorAll('a[aria-current="page"], a[data-e2e="nav-foryou"], a[href="/"], a[href="/foryou"]').forEach((homeEl) => {
      homeEl.classList.add("kt-accent-text-target");
      homeEl.style.setProperty("color", color, "important");
      homeEl.querySelectorAll("span, p, div, svg, path").forEach((child) => {
        child.classList.add("kt-accent-text-target");
        child.style.setProperty("color", color, "important");
        if (child.tagName.toLowerCase() === "svg" || child.tagName.toLowerCase() === "path") {
          child.style.setProperty("fill", color, "important");
        }
      });
    });

    nav.querySelectorAll("a, button, span, div, p, sup, svg, path").forEach((el) => {
      const fillAttr = el.getAttribute && el.getAttribute("fill");
      const strokeAttr = el.getAttribute && el.getAttribute("stroke");
      if (isTikTokRedColor(fillAttr) || isTikTokRedColor(strokeAttr)) {
        el.classList.add("kt-accent-text-target");
        if (isTikTokRedColor(fillAttr)) el.style.setProperty("fill", color, "important");
        if (isTikTokRedColor(strokeAttr)) el.style.setProperty("stroke", color, "important");
        const row = el.closest("a, button");
        if (row) {
          row.classList.add("kt-accent-text-target");
          row.style.setProperty("color", color, "important");
          row.querySelectorAll("span, p, svg, path").forEach((tEl) => {
            tEl.classList.add("kt-accent-text-target");
            tEl.style.setProperty("color", color, "important");
            if (tEl.tagName.toLowerCase() === "svg" || tEl.tagName.toLowerCase() === "path") {
              tEl.style.setProperty("fill", color, "important");
            }
          });
        }
      }
      const cs = window.getComputedStyle(el);
      if (isTikTokRedColor(cs.backgroundColor)) {
        el.classList.add("kt-accent-bg-target");
        el.style.setProperty("background-color", color, "important");
        el.style.setProperty("border-color", color, "important");
      }
      if (isTikTokRedColor(cs.color)) {
        el.classList.add("kt-accent-text-target");
        el.style.setProperty("color", color, "important");
        const row = el.closest("a, button");
        if (row) {
          row.querySelectorAll("svg, path, span, p").forEach((sib) => {
            sib.classList.add("kt-accent-text-target");
            sib.style.setProperty("color", color, "important");
            if (sib.tagName.toLowerCase() === "svg" || sib.tagName.toLowerCase() === "path") {
              sib.style.setProperty("fill", color, "important");
            }
          });
        }
      }
    });
  });

  document.querySelectorAll('button, [data-e2e="feed-follow"], div[class*="DivFollowIcon"]').forEach((btn) => {
    if (isTimelineOrVolume(btn) || btn.closest("#kt-dock") || btn.closest("#kt-update-backdrop")) return;
    const e2e = (btn.getAttribute("data-e2e") || "").toLowerCase();
    const aria = (btn.getAttribute("aria-label") || "").toLowerCase();
    const txt = (btn.innerText || "").trim().toLowerCase();
    const cs = window.getComputedStyle(btn);

    const isFollowBtn =
      e2e.includes("follow") ||
      aria.includes("follow") ||
      txt === "follow" ||
      txt === "subscribe";

    if (isFollowBtn || isTikTokRedColor(cs.backgroundColor)) {
      btn.classList.add("kt-accent-bg-target");
      btn.style.setProperty("background-color", color, "important");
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
    if (
      btn.closest("#kt-dock") ||
      btn.closest("#kt-clock") ||
      btn.closest("#kt-update-backdrop") ||
      btn.closest("#kt-badge-toast-container")
    )
      return;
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
    if (settings.removeMode) {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (hoveredRemoveEl && hoveredRemoveEl !== target) {
        hoveredRemoveEl.classList.remove("kt-removable-hover");
        hoveredRemoveEl = null;
      }
      if (
        target &&
        target !== document.body &&
        target !== document.documentElement &&
        !target.closest("#kt-dock") &&
        !target.closest("#kt-update-backdrop") &&
        !target.closest("#kt-badge-toast-container") &&
        !target.closest(".kt-own")
      ) {
        hoveredRemoveEl = target;
        hoveredRemoveEl.classList.add("kt-removable-hover");
      }
      return;
    }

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
    if (btn.closest("#kt-dock") || btn.closest("#kt-clock") || btn.closest("#kt-update-backdrop")) return;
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
  settings.removedSelectors = [];
  chrome.storage.local.set({ buttonPositions: {}, removedSelectors: [] });
  updateDockUI();
  restoreRemovedElements();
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

function spawnAccentHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "kt-accent-heart";
  const rot = Math.round((Math.random() - 0.5) * 34);
  heart.style.setProperty("--kt-rot", `${rot}deg`);
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.innerHTML = `<svg viewBox="0 0 24 24" width="64" height="64" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 900);
}

function triggerSearchBounce() {
  if (!settings.searchBounce) return;
  setTimeout(() => {
    const searchPanel =
      document.querySelector('[data-e2e="search-box"]') ||
      document.querySelector('[data-e2e="search-user-input"]')?.closest("form") ||
      document.querySelector('div[class*="DivSearchBarContainer"]') ||
      document.querySelector('div[class*="DivSearchDrawer"]') ||
      document.querySelector('input[type="search"]')?.parentElement;
    if (searchPanel) {
      searchPanel.classList.remove("kt-search-bounce");
      void searchPanel.offsetWidth;
      searchPanel.classList.add("kt-search-bounce");
      setTimeout(() => searchPanel.classList.remove("kt-search-bounce"), 520);
    }
  }, 40);
}

document.addEventListener(
  "click",
  (e) => {
    if (settings.removeMode) {
      const target = e.target;
      if (
        target &&
        target !== document.body &&
        target !== document.documentElement &&
        !target.closest("#kt-dock") &&
        !target.closest("#kt-update-backdrop") &&
        !target.closest("#kt-badge-toast-container") &&
        !target.closest(".kt-own")
      ) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (target.closest("#kt-clock")) {
          settings.clockEnabled = false;
          chrome.storage.local.set({ clockEnabled: false });
          applySettings({ clockEnabled: false });
          hoveredRemoveEl = null;
          return;
        }
        target.classList.remove("kt-removable-hover");
        target.classList.add("kt-user-removed");
        const sel = buildElementSelector(target);
        if (sel) {
          const updated = Array.from(new Set([...(settings.removedSelectors || []), sel]));
          settings.removedSelectors = updated;
          chrome.storage.local.set({ removedSelectors: updated });
        }
        hoveredRemoveEl = null;
      }
      return;
    }

    if (settings.editMode) return;

    const searchTrigger = e.target.closest(
      '[data-e2e="search-box"], [data-e2e="nav-search"], button[aria-label*="Search" i], input[type="search"], div[class*="DivSearchBar"]'
    );
    if (searchTrigger) {
      triggerSearchBounce();
    }

    const videoArea = e.target.closest('video, div[class*="DivVideoContainer"], div[class*="DivPlayerContainer"], div[class*="DivBasicPlayerWrapper"]');
    if (videoArea && !e.target.closest("button") && !e.target.closest("a") && !e.target.closest("#kt-dock")) {
      const now = Date.now();
      clickTimes = clickTimes.filter((t) => now - t < 420);
      clickTimes.push(now);
      if (clickTimes.length >= 2) {
        spawnAccentHeart(e.clientX, e.clientY);
      }
    }

    if (!settings.followBounce) return;
    const btn = e.target.closest("button");
    if (!btn) return;

    const e2e = (btn.getAttribute("data-e2e") || "").toLowerCase();
    const txt = (btn.innerText || "").trim().toLowerCase();
    const isFollow =
      e2e.includes("follow") ||
      txt === "follow" ||
      txt === "following" ||
      txt === "subscribe" ||
      txt === "subscribed";

    if (isFollow) {
      btn.classList.remove("kt-follow-bounce");
      void btn.offsetWidth;
      btn.classList.add("kt-follow-bounce");
      setTimeout(() => btn.classList.remove("kt-follow-bounce"), 680);
    }
  },
  true
);

/* Video (No Watermark) & Audio (MP3) Downloader */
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

function findCurrentTikTokPostUrl(videoEl) {
  if (window.location.pathname.includes("/video/") || window.location.pathname.includes("/photo/")) {
    return window.location.href.split("?")[0];
  }
  const card = videoEl ? videoEl.closest('article, [data-e2e="recommend-list-item-container"], div[class*="DivItemContainer"]') : null;
  const searchScope = card || document;
  const videoLink = searchScope.querySelector('a[href*="/video/"]');
  if (videoLink && videoLink.href) {
    return videoLink.href.split("?")[0];
  }
  const authorLink = searchScope.querySelector('a[href^="/@"]');
  if (authorLink && authorLink.href) {
    return authorLink.href.split("?")[0];
  }
  return window.location.href;
}

function extractDirectBrowserMediaUrl(videoEl) {
  if (!videoEl) return "";
  if (videoEl.currentSrc && !videoEl.currentSrc.startsWith("blob:")) return videoEl.currentSrc;
  if (videoEl.src && !videoEl.src.startsWith("blob:")) return videoEl.src;
  const sourceEl = videoEl.querySelector("source[src]");
  if (sourceEl && sourceEl.src && !sourceEl.src.startsWith("blob:")) return sourceEl.src;
  return "";
}

function showQuickStatusToast(title, subtitle) {
  showSystemToast({
    type: "info",
    tag: "",
    label: title,
    reason: subtitle
  });
}

async function triggerBrowserDownload(mediaUrl, filename) {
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
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  } catch (_) {
    chrome.runtime.sendMessage({
      type: "DOWNLOAD_DIRECT_MEDIA",
      url: mediaUrl,
      filename
    });
  }
}

async function downloadCurrentVideoNoWatermark(overrideUrl) {
  const videoEl = pickActiveVideoElement();
  const postUrl = overrideUrl || findCurrentTikTokPostUrl(videoEl);
  showQuickStatusToast("Downloading video", "Fetching clean video without watermark...");

  chrome.runtime.sendMessage({ type: "RESOLVE_TIKTOK_MEDIA", pageUrl: postUrl }, async (resp) => {
    if (resp && resp.ok && resp.videoUrl) {
      const cleanName = `kerotok_nowm_${Date.now()}.mp4`;
      await triggerBrowserDownload(resp.videoUrl, cleanName);
      return;
    }
    const fallbackUrl = extractDirectBrowserMediaUrl(videoEl);
    if (fallbackUrl) {
      await triggerBrowserDownload(fallbackUrl, `kerotok_video_${Date.now()}.mp4`);
    } else {
      showQuickStatusToast("Download failed", "Open the video directly and try again.");
    }
  });
}

async function downloadCurrentAudioMp3(overrideUrl) {
  const videoEl = pickActiveVideoElement();
  const postUrl = overrideUrl || findCurrentTikTokPostUrl(videoEl);
  showQuickStatusToast("Downloading audio", "Extracting audio track as MP3...");

  chrome.runtime.sendMessage({ type: "RESOLVE_TIKTOK_MEDIA", pageUrl: postUrl }, async (resp) => {
    if (resp && resp.ok && resp.audioUrl) {
      const mp3Name = `kerotok_audio_${Date.now()}.mp3`;
      await triggerBrowserDownload(resp.audioUrl, mp3Name);
      return;
    }
    showQuickStatusToast("Audio unavailable", "Could not extract MP3 for this post.");
  });
}

/* Corner Control Dock */
/* Floating control panel: left side, draggable, 30% opacity until hovered */
const KT_PANEL_DEFAULT_POS = { left: 16, top: 96 };
const ktUI = { switches: {}, groups: {}, inputs: {}, valueEls: {} };

function ktEl(tag, props, children) {
  const el = document.createElement(tag);
  Object.keys(props || {}).forEach((k) => {
    if (k === "class") el.className = props[k];
    else if (k === "text") el.textContent = props[k];
    else el.setAttribute(k, props[k]);
  });
  (children || []).forEach((c) => c && el.appendChild(c));
  return el;
}

function ktIcon(d, size) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size || 16));
  svg.setAttribute("height", String(size || 16));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  svg.appendChild(p);
  return svg;
}

function ktSave(patch) {
  chrome.storage.local.set(patch);
  applySettings(patch);
}

function ktIsOn(key) {
  return key === "clockEnabled" ? settings.clockEnabled !== false : Boolean(settings[key]);
}

function ktToggleRow(key, label) {
  const sw = ktEl("div", { class: "kt-switch", role: "switch", tabindex: "0", "aria-checked": "false", "aria-label": label });
  const flip = () => {
    const next = !ktIsOn(key);
    const patch = { [key]: next };
    if (key === "editMode" && next) patch.removeMode = false;
    if (key === "removeMode" && next) patch.editMode = false;
    ktSave(patch);
  };
  const row = ktEl("div", { class: "kt-row" }, [ktEl("span", { class: "kt-label", text: label }), sw]);
  row.addEventListener("click", flip);
  sw.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      flip();
    }
  });
  ktUI.switches[key] = sw;
  return row;
}

function ktHint(text) {
  return ktEl("p", { class: "kt-hint", text });
}

function ktTextInput(key, placeholder, onValue) {
  const input = ktEl("input", { class: "kt-input", type: "text", placeholder, spellcheck: "false", autocomplete: "off" });
  input.addEventListener("input", () => onValue(input.value.trim(), input.value));
  ktUI.inputs[key] = input;
  return input;
}

function ktPickImage(file, maxSide, mime) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const raw = String(reader.result || "");
      const img = new Image();
      img.onerror = () => resolve(raw.length < 1500000 ? raw : "");
      img.onload = () => {
        try {
          const s = Math.min(1, maxSide / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * s));
          c.height = Math.max(1, Math.round(img.height * s));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL(mime, 0.85));
        } catch (_) {
          resolve(raw.length < 1500000 ? raw : "");
        }
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

function ktUploadButton(label, maxSide, mime, onDone) {
  const input = ktEl("input", { type: "file", accept: "image/*", hidden: "" });
  input.addEventListener("change", async () => {
    const file = input.files && input.files[0];
    input.value = "";
    if (!file) return;
    const url = await ktPickImage(file, maxSide, mime);
    if (url) onDone(url);
    else showQuickStatusToast("Upload failed", "Try a smaller image.");
  });
  const btn = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: label });
  btn.addEventListener("click", () => input.click());
  return [btn, input];
}

function ktGroup(id, title, children) {
  const head = ktEl("button", { class: "kt-group-head", type: "button", "aria-expanded": "false" }, [
    ktEl("span", { text: title }),
    ktIcon("M6 9l6 6 6-6", 16)
  ]);
  const body = ktEl("div", { class: "kt-group-body" }, children);
  const group = ktEl("div", { class: "kt-group" }, [head, body]);
  head.addEventListener("click", () => {
    const g = { ...(settings.dockGroups || {}) };
    g[id] = !g[id];
    ktSave({ dockGroups: g });
  });
  ktUI.groups[id] = group;
  return group;
}

function ktPlaceDock() {
  const dock = document.getElementById("kt-dock");
  if (!dock || settings.dockHidden) return;
  const p = settings.dockPos && typeof settings.dockPos.left === "number" && typeof settings.dockPos.top === "number"
    ? settings.dockPos
    : KT_PANEL_DEFAULT_POS;
  const maxLeft = Math.max(8, window.innerWidth - dock.offsetWidth - 8);
  const maxTop = Math.max(8, window.innerHeight - dock.offsetHeight - 8);
  dock.style.setProperty("left", `${Math.min(maxLeft, Math.max(8, Math.round(p.left)))}px`, "important");
  dock.style.setProperty("top", `${Math.min(maxTop, Math.max(8, Math.round(p.top)))}px`, "important");
}

function ktAttachDrag(handle, dock, onTap) {
  let st = null;
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".kt-icon-btn")) return;
    const r = dock.getBoundingClientRect();
    st = { id: e.pointerId, x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false };
    try { handle.setPointerCapture(e.pointerId); } catch (_) {}
  });
  handle.addEventListener("pointermove", (e) => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x;
    const dy = e.clientY - st.y;
    if (!st.moved && Math.hypot(dx, dy) < 4) return;
    st.moved = true;
    dock.classList.add("kt-dragging");
    settings.dockPos = { left: st.l + dx, top: st.t + dy };
    ktPlaceDock();
  });
  const end = (e) => {
    if (!st || e.pointerId !== st.id) return;
    const moved = st.moved;
    try { handle.releasePointerCapture(st.id); } catch (_) {}
    st = null;
    dock.classList.remove("kt-dragging");
    if (moved) {
      const r = dock.getBoundingClientRect();
      const pos = { left: Math.round(r.left), top: Math.round(r.top) };
      settings.dockPos = pos;
      chrome.storage.local.set({ dockPos: pos });
    } else if (onTap && e.type === "pointerup") {
      onTap();
    }
  };
  handle.addEventListener("pointerup", end);
  handle.addEventListener("pointercancel", end);
}

function createDock() {
  if (!document.body || document.getElementById("kt-dock")) return;

  const dock = ktEl("div", { id: "kt-dock" });
  ["keydown", "keyup", "keypress"].forEach((t) => dock.addEventListener(t, (e) => e.stopPropagation()));

  /* minimized logo */
  const logoBtn = ktEl("button", { id: "kt-dock-logo-btn", type: "button", title: "Open KeroTok" });
  const logoImg = ktEl("img", { alt: "KeroTok" });
  logoImg.src = KT_LOGO_DATA_URI;
  logoBtn.appendChild(logoImg);
  ktAttachDrag(logoBtn, dock, () => ktSave({ dockMinimized: false }));

  /* header */
  const minBtn = ktEl("button", { class: "kt-icon-btn", type: "button", title: "Minimize", "aria-label": "Minimize" }, [ktIcon("M5 12h14", 16)]);
  minBtn.addEventListener("click", () => ktSave({ dockMinimized: true }));
  const hideBtn = ktEl("button", { class: "kt-icon-btn", type: "button", title: "Hide panel (bring it back from the extension icon)", "aria-label": "Hide panel" }, [ktIcon("M6 6l12 12M18 6L6 18", 16)]);
  hideBtn.addEventListener("click", () => ktSave({ dockHidden: true }));
  const headLogo = ktEl("img", { class: "kt-head-logo", alt: "" });
  headLogo.src = KT_LOGO_DATA_URI;
  const head = ktEl("div", { class: "kt-head" }, [headLogo, ktEl("span", { class: "kt-head-title", text: "KeroTok" }), minBtn, hideBtn]);
  ktAttachDrag(head, dock, null);

  /* downloads */
  const dlVideo = ktEl("button", { class: "kt-btn kt-btn-primary", type: "button", title: "Download video without watermark", text: "Video (No WM)" });
  dlVideo.addEventListener("click", () => downloadCurrentVideoNoWatermark());
  const dlAudio = ktEl("button", { class: "kt-btn", type: "button", title: "Download audio as MP3", text: "Audio (MP3)" });
  dlAudio.addEventListener("click", () => downloadCurrentAudioMp3());
  const actions = ktEl("div", { class: "kt-actions" }, [dlVideo, dlAudio]);

  /* playback */
  const speedVal = ktEl("span", { class: "kt-value", text: "1x" });
  const speed = ktEl("input", { class: "kt-range", type: "range", min: "0.25", max: "3", step: "0.25", value: "1", "aria-label": "Playback speed" });
  speed.addEventListener("input", () => ktSave({ playbackSpeed: parseFloat(speed.value) || 1 }));
  ktUI.inputs.speed = speed;
  ktUI.valueEls.speed = speedVal;
  const speedRow = ktEl("div", { class: "kt-row kt-static" }, [ktEl("span", { class: "kt-label", text: "Playback speed" }), speedVal]);

  const gPlayback = ktGroup("playback", "Playback", [
    speedRow,
    speed,
    ktToggleRow("preventTabPause", "Keep playing on tab switch"),
    ktToggleRow("autoScroll", "Auto scroll to next video"),
    ktToggleRow("dynamicAudio", "Headphone dynamic audio")
  ]);

  /* view */
  const gView = ktGroup("view", "Video & layout", [
    ktToggleRow("cleanView", "Dim sidebar and header"),
    ktToggleRow("hideVideoMeta", "Hide name & description"),
    ktToggleRow("cinemaMode", "Cinema video boost"),
    ktToggleRow("makeVideoBigger", "Make video bigger"),
    ktToggleRow("clockEnabled", "Corner clock")
  ]);

  /* effects */
  const gFx = ktGroup("effects", "Animations", [
    ktToggleRow("followBounce", "Jumping follow button"),
    ktToggleRow("searchBounce", "Search bounce")
  ]);

  /* appearance */
  const color = ktEl("input", { class: "kt-color", type: "color", value: "#0088ff", title: "Pick accent color" });
  color.addEventListener("input", () => ktSave({ accentColor: color.value, accentEnabled: true }));
  ktUI.inputs.accentColor = color;
  const accentSwitch = ktEl("div", { class: "kt-switch", role: "switch", tabindex: "0", "aria-checked": "false", "aria-label": "Accent color" });
  const flipAccent = () => ktSave({ accentEnabled: !ktIsOn("accentEnabled") });
  accentSwitch.addEventListener("click", flipAccent);
  accentSwitch.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flipAccent(); }
  });
  ktUI.switches.accentEnabled = accentSwitch;
  const accentRow = ktEl("div", { class: "kt-row kt-static" }, [
    ktEl("span", { class: "kt-label", text: "Accent color" }),
    ktEl("div", { class: "kt-row-end" }, [color, accentSwitch])
  ]);

  const bgInput = ktTextInput("customBgUrl", "Background image URL", (val) =>
    ktSave({ customBgUrl: val, customBgEnabled: Boolean(val) })
  );
  const [bgUpload, bgFile] = ktUploadButton("Upload image", 1920, "image/jpeg", (url) =>
    ktSave({ customBgUrl: url, customBgEnabled: true })
  );
  const bgClear = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Clear" });
  bgClear.addEventListener("click", () => ktSave({ customBgUrl: "", customBgEnabled: false }));

  const gLook = ktGroup("look", "Appearance", [
    accentRow,
    ktToggleRow("customBgEnabled", "Custom feed background"),
    bgInput,
    ktEl("div", { class: "kt-btn-row" }, [bgUpload, bgFile, bgClear])
  ]);

  /* browser tab */
  const tabTitle = ktTextInput("customTabTitle", "Custom tab title", (_, raw) => ktSave({ customTabTitle: raw }));
  const tabIcon = ktTextInput("customTabIcon", "Custom tab icon URL", (val) => ktSave({ customTabIcon: val }));
  const [iconUpload, iconFile] = ktUploadButton("Upload icon", 64, "image/png", (url) => ktSave({ customTabIcon: url }));
  const tabReset = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Reset tab" });
  tabReset.addEventListener("click", () => ktSave({ customTabTitle: "", customTabIcon: "" }));
  const gTab = ktGroup("tab", "Browser tab", [
    tabTitle,
    tabIcon,
    ktEl("div", { class: "kt-btn-row" }, [iconUpload, iconFile, tabReset])
  ]);

  /* edit page */
  const resetBtn = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Reset positions & removed items" });
  resetBtn.addEventListener("click", () => resetButtonPositions());
  const gEdit = ktGroup("edit", "Edit page", [
    ktToggleRow("editMode", "Move buttons (drag)"),
    ktToggleRow("removeMode", "Remove elements (click)"),
    ktHint("Turn one on, then drag or click things on the TikTok page."),
    ktEl("div", { class: "kt-btn-row" }, [resetBtn])
  ]);

  const discordBtn = ktEl("button", { class: "kt-btn kt-discord", type: "button", title: "Join our Discord server", text: "Our Discord" });
  discordBtn.addEventListener("click", () => window.open(KT_DISCORD_URL, "_blank", "noopener,noreferrer"));

  const body = ktEl("div", { class: "kt-body" }, [actions, gPlayback, gView, gFx, gLook, gTab, gEdit, ktEl("div", { class: "kt-btn-row" }, [discordBtn])]);
  const panel = ktEl("div", { class: "kt-panel" }, [head, body]);

  dock.appendChild(logoBtn);
  dock.appendChild(panel);
  document.body.appendChild(dock);
  updateDockUI();
}

function updateDockUI() {
  const dock = document.getElementById("kt-dock");
  if (!dock) return;
  dock.classList.toggle("kt-minimized", Boolean(settings.dockMinimized));

  Object.keys(ktUI.switches).forEach((key) => {
    const on = ktIsOn(key);
    ktUI.switches[key].classList.toggle("kt-on", on);
    ktUI.switches[key].setAttribute("aria-checked", on ? "true" : "false");
  });

  const open = settings.dockGroups || {};
  Object.keys(ktUI.groups).forEach((id) => {
    const isOpen = Boolean(open[id]);
    ktUI.groups[id].classList.toggle("kt-open", isOpen);
    const head = ktUI.groups[id].querySelector(".kt-group-head");
    if (head) head.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  const spd = parseFloat(settings.playbackSpeed) || 1;
  const speed = ktUI.inputs.speed;
  if (speed) {
    if (speed.value !== String(spd)) speed.value = String(spd);
    speed.style.setProperty("--kt-pct", `${((spd - 0.25) / 2.75) * 100}%`);
  }
  const sv = ktUI.valueEls.speed;
  if (sv && sv.textContent !== `${spd}x`) sv.textContent = `${spd}x`;

  const color = ktUI.inputs.accentColor;
  if (color && /^#[0-9a-f]{6}$/i.test(settings.accentColor || "") && color.value !== settings.accentColor.toLowerCase()) {
    color.value = settings.accentColor;
  }

  [["customBgUrl", "Background image URL"], ["customTabIcon", "Custom tab icon URL"]].forEach(([key, ph]) => {
    const el = ktUI.inputs[key];
    if (!el || document.activeElement === el) return;
    const v = settings[key] || "";
    const isData = v.startsWith("data:");
    el.value = isData ? "" : v;
    el.placeholder = isData ? "Uploaded image in use" : ph;
  });
  const tt = ktUI.inputs.customTabTitle;
  if (tt && document.activeElement !== tt) tt.value = settings.customTabTitle || "";

  ktPlaceDock();
}

window.addEventListener("resize", ktPlaceDock);

/* Follow TikTok's light / dark theme */
let ktThemeSet = false;
function syncPageTheme() {
  const parse = (c) => {
    const m = (c || "").match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(",").map((s) => parseFloat(s));
    return p.length >= 4 && p[3] === 0 ? null : p;
  };
  const rgb =
    parse(getComputedStyle(document.body || document.documentElement).backgroundColor) ||
    parse(getComputedStyle(document.documentElement).backgroundColor);
  let light;
  if (rgb) {
    light = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2] > 150;
  } else if (!ktThemeSet) {
    light = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
  } else {
    return;
  }
  ktThemeSet = true;
  document.documentElement.classList.toggle("kt-light", light);
}

/* keep every open TikTok tab in sync with the panel */
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  const patch = {};
  Object.keys(changes).forEach((k) => {
    if (k in DEFAULT_SETTINGS && k !== "remoteNotice") {
      patch[k] = changes[k].newValue === undefined ? DEFAULT_SETTINGS[k] : changes[k].newValue;
    }
  });
  if (Object.keys(patch).length) applySettings(patch);
});

/* ===== Share panel: "KeroTok" section (get video / get audio / video info) ===== */
const KT_DISCORD_URL = "https://discord.gg/HvdhshUXb";
const KT_SHARE_BRANDS = ["whatsapp", "facebook", "telegram", "twitter", "reddit", "linkedin", "pinterest"];
const KT_SHARE_CARD_SEL =
  'article, [data-e2e="recommend-list-item-container"], [data-e2e="browse-video"], div[class*="DivItemContainer"], div[class*="DivVideoFeedItem"], div[class*="DivFeedItem"]';
const KT_OWN_UI_SEL = "#kt-dock, #kt-share-section, #kt-info-backdrop, #kt-badge-toast-container, #kt-update-backdrop";
let ktShareCtx = null;
let ktShareBurstUntil = 0;

/* remember which video the person pressed "Share" on */
document.addEventListener(
  "click",
  (e) => {
    const t = e.target;
    if (!t || !t.closest || t.closest(KT_OWN_UI_SEL)) return;
    let n = t;
    for (let i = 0; n && n !== document.body && i < 6; i += 1, n = n.parentElement) {
      const e2e = (n.getAttribute("data-e2e") || "").toLowerCase();
      const aria = (n.getAttribute("aria-label") || "").toLowerCase();
      if (e2e.includes("share") || /share|bendrinti|partager|teilen|compartir|поделиться/.test(aria)) {
        ktShareCtx = { card: t.closest(KT_SHARE_CARD_SEL) };
        ktShareBurstUntil = Date.now() + 8000;
        return;
      }
    }
  },
  true
);

function ktHandleFrom(el) {
  if (!el) return "";
  const href = el.getAttribute("href") || (el.closest && el.closest("a") && el.closest("a").getAttribute("href")) || "";
  const m = href.match(/\/@([A-Za-z0-9._]+)/);
  if (m) return m[1];
  const t = (el.textContent || "").trim().replace(/^@+/, "");
  return /^[A-Za-z0-9._]{2,32}$/.test(t) ? t : "";
}

/* TikTok video IDs are snowflakes: the top bits are the upload time (unix seconds) */
function ktTimeFromId(id) {
  try {
    const ts = Number(BigInt(id) >> 32n);
    if (ts > 1400000000 && ts < 4000000000) return new Date(ts * 1000);
  } catch (_) {}
  return null;
}

function ktResolvePost() {
  const card = ktShareCtx && ktShareCtx.card && document.contains(ktShareCtx.card) ? ktShareCtx.card : null;
  const videoEl = (card && card.querySelector("video")) || pickActiveVideoElement();
  const scope =
    card || (videoEl && videoEl.closest('article, [data-e2e="recommend-list-item-container"], div[class*="DivItemContainer"]')) || document;

  let url = "";
  if (card) {
    const a = card.querySelector('a[href*="/video/"], a[href*="/photo/"]');
    if (a && a.href) url = a.href.split("?")[0];
  }
  if (!url && /\/(video|photo)\/\d+/.test(location.pathname)) url = location.href.split("?")[0];

  let handle = "";
  let id = "";
  const m = url.match(/\/@([^/]+)\/(?:video|photo)\/(\d+)/);
  if (m) {
    handle = decodeURIComponent(m[1]);
    id = m[2];
  }
  if (!id && videoEl) {
    const w = videoEl.closest('[id^="xgwrapper"]');
    const mm = w && w.id.match(/(\d{15,})$/);
    if (mm) id = mm[1];
  }
  if (!handle) {
    handle = ktHandleFrom(scope.querySelector('[data-e2e="video-author-uniqueid"], [data-e2e="browse-username"], a[href^="/@"]'));
  }
  if (!url && id && handle) url = `https://www.tiktok.com/@${handle}/video/${id}`;
  if (!url) url = findCurrentTikTokPostUrl(videoEl);

  const descEl = scope.querySelector('[data-e2e="video-desc"], [data-e2e="browse-video-desc"]');
  const desc = descEl ? (descEl.innerText || descEl.textContent || "").trim() : "";
  return { url, id, handle, desc, time: id ? ktTimeFromId(id) : null };
}

/* --- video info popup --- */
function ktCloseInfo() {
  const b = document.getElementById("kt-info-backdrop");
  if (b) b.remove();
}

function ktFmtTime(d) {
  try {
    return d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
  } catch (_) {
    return d.toLocaleString();
  }
}

function ktShowVideoInfo() {
  ktCloseInfo();
  const post = ktResolvePost();

  const mkRow = (label, text, cls) => {
    const val = ktEl("div", { class: `kt-info-value ${cls || ""}`.trim(), text });
    return { row: ktEl("div", { class: "kt-info-row" }, [ktEl("div", { class: "kt-info-label", text: label }), val]), val };
  };

  /* privacy: the place a video was published from is never shown */
  const where = mkRow("Published from", "Error", "kt-info-error");
  const who = mkRow("Publisher", post.handle ? `@${post.handle}` : "Loading...");
  const when = mkRow("Published", post.time ? ktFmtTime(post.time) : "Loading...");
  const bio = mkRow("Video bio", post.desc || "Loading...", "kt-info-bio");

  const closeBtn = ktEl("div", { class: "kt-info-close", role: "button", tabindex: "0", title: "Close", "aria-label": "Close", text: "\u00d7" });
  const card = ktEl("div", { id: "kt-info-modal", role: "dialog", "aria-label": "Video info" }, [
    ktEl("div", { class: "kt-info-head" }, [ktEl("span", { text: "Video info" }), closeBtn]),
    where.row,
    who.row,
    when.row,
    bio.row
  ]);
  const backdrop = ktEl("div", { id: "kt-info-backdrop", class: "kt-own" }, [card]);

  /* keep TikTok from treating clicks here as "outside" clicks that close its share panel */
  ["mousedown", "pointerdown", "mouseup", "pointerup", "click"].forEach((t) => backdrop.addEventListener(t, (e) => e.stopPropagation()));
  ["keydown", "keyup", "keypress"].forEach((t) => backdrop.addEventListener(t, (e) => e.stopPropagation()));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) ktCloseInfo();
  });
  closeBtn.addEventListener("click", ktCloseInfo);
  const onEsc = (e) => {
    if (e.key === "Escape") {
      document.removeEventListener("keydown", onEsc, true);
      ktCloseInfo();
    }
  };
  document.addEventListener("keydown", onEsc, true);
  document.body.appendChild(backdrop);

  /* fill whatever the page did not show from the post itself */
  if (post.handle && post.time && post.desc) return;
  chrome.runtime.sendMessage({ type: "GET_VIDEO_INFO", pageUrl: post.url }, (resp) => {
    if (chrome.runtime.lastError) resp = null;
    if (!document.body.contains(backdrop)) return;
    const ok = resp && resp.ok;
    if (!post.handle) who.val.textContent = ok && resp.author ? `@${resp.author}` : "Unavailable";
    if (!post.time) {
      const d = ok && resp.createTime ? new Date(resp.createTime * 1000) : null;
      when.val.textContent = d && !Number.isNaN(d.getTime()) ? ktFmtTime(d) : "Unavailable";
    }
    if (!post.desc) bio.val.textContent = ok && resp.title ? resp.title : "No bio";
  });
}

/* --- the KeroTok section that sits under TikTok's share buttons --- */
function ktBuildShareSection() {
  const mk = (bg, d, label, onClick) => {
    const circle = ktEl("div", { class: "kt-ss-circle" }, [ktIcon(d, 34)]);
    circle.style.background = bg;
    const item = ktEl("div", { class: "kt-ss-item", role: "button", tabindex: "0", title: label }, [circle, ktEl("span", { class: "kt-ss-name", text: label })]);
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }
    });
    return item;
  };

  const row = ktEl("div", { class: "kt-ss-row" }, [
    mk("#fe2c55", "M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14", "get video", () => downloadCurrentVideoNoWatermark(ktResolvePost().url)),
    mk("#25d9d3", "M3 7.5h3L10 4v9L6 9.5H3zM13.5 6.5a4 4 0 0 1 0 5M16 4a7.5 7.5 0 0 1 0 10M12 16.5V21m0 0l-2-2m2 2l2-2", "get audio", () => downloadCurrentAudioMp3(ktResolvePost().url)),
    mk("#69b4ff", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5.5M12 7.5h.01", "video info", () => ktShowVideoInfo())
  ]);

  const sec = ktEl("div", { id: "kt-share-section", class: "kt-own" }, [ktEl("div", { class: "kt-ss-label", text: "KeroTok" }), row]);
  ["keydown", "keyup", "keypress"].forEach((t) => sec.addEventListener(t, (e) => e.stopPropagation()));
  return sec;
}

function ktCommonAncestor(a, b) {
  const seen = new Set();
  for (let x = a; x; x = x.parentElement) seen.add(x);
  for (let y = b; y; y = y.parentElement) if (seen.has(y)) return y;
  return null;
}

/* find TikTok's share card without relying on its (changing) class names or language */
function ktLocateShareCard() {
  if (!document.body) return null;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const t = n.nodeValue;
      return t && t.length <= 14 && KT_SHARE_BRANDS.includes(t.trim().toLowerCase()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const hits = [];
  const seen = new Set();
  let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement;
    if (!el || el.closest(KT_OWN_UI_SEL)) continue;
    const key = node.nodeValue.trim().toLowerCase();
    if (seen.has(key)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    seen.add(key);
    hits.push(el);
    if (hits.length === 2) break;
  }
  if (hits.length < 2) return null;

  const common = ktCommonAncestor(hits[0], hits[1]);
  if (!common || common === document.body) return null;
  const rowRect = common.getBoundingClientRect();
  if (rowRect.height > 320) return null;

  const isOverlay = (r) => r.width >= window.innerWidth - 2 && r.height >= window.innerHeight - 2;
  let card = common.closest('[role="dialog"]');
  if (card && isOverlay(card.getBoundingClientRect())) card = null;

  if (!card) {
    let lastOk = null;
    for (let n = common.parentElement; n && n !== document.body; n = n.parentElement) {
      const r = n.getBoundingClientRect();
      if (isOverlay(r) || n.querySelector("video")) break;
      lastOk = n;
      const bg = getComputedStyle(n).backgroundColor || "";
      const opaque = bg && bg !== "transparent" && !/rgba?\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg);
      if (opaque && r.height >= rowRect.height + 100 && r.width >= 240) {
        card = n;
        break;
      }
    }
    if (!card) card = lastOk;
  }
  return card;
}

function ktTryInjectShare() {
  const card = ktLocateShareCard();
  if (!card) return;
  let sec = document.getElementById("kt-share-section");
  if (sec && sec.parentElement === card && card.lastElementChild === sec) return;
  if (!sec) sec = ktBuildShareSection();
  card.appendChild(sec);
}

let ktShareSlow = 0;
setInterval(() => {
  if (document.hidden) return;
  const burst = Date.now() < ktShareBurstUntil;
  ktShareSlow = (ktShareSlow + 1) % 5;
  if (!burst && ktShareSlow !== 0) return; /* ~1s normally, ~0.2s right after pressing Share */
  try {
    ktTryInjectShare();
  } catch (_) {}
}, 200);

/* Update Notice Modal */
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

function formatExactNumberStr(rawText) {
  if (!rawText) return null;
  const t = rawText.trim();
  const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(k|m|b)\+?$/i);
  if (!m) return null;
  const numPart = parseFloat(m[1].replace(",", "."));
  if (Number.isNaN(numPart)) return null;
  const suffix = m[2].toLowerCase();
  let mult = 1;
  if (suffix === "k") mult = 1000;
  else if (suffix === "m") mult = 1000000;
  else if (suffix === "b") mult = 1000000000;
  const exact = Math.round(numPart * mult);
  return exact.toLocaleString("en-US");
}

function applyExactNumbers() {
  const enabled = Boolean(settings.noNumberRounding);
  if (!enabled) {
    document.querySelectorAll("[data-kt-orig-num]").forEach((el) => {
      el.textContent = el.dataset.ktOrigNum;
      delete el.dataset.ktOrigNum;
    });
    return;
  }

  const statSelectors = [
    '[data-e2e="like-count"]',
    '[data-e2e="comment-count"]',
    '[data-e2e="share-count"]',
    '[data-e2e="collect-count"]',
    '[data-e2e="followers-count"]',
    '[data-e2e="following-count"]',
    '[data-e2e="likes-count"]',
    'strong[data-e2e*="count" i]',
    'span[data-e2e*="count" i]'
  ];

  document.querySelectorAll(statSelectors.join(",")).forEach((el) => {
    if (el.closest("#kt-dock") || el.closest("#kt-clock") || el.closest("#kt-update-backdrop")) return;
    if (el.children.length > 0) return;
    if (!el.dataset.ktOrigNum) {
      const exact = formatExactNumberStr(el.textContent);
      if (exact) {
        el.dataset.ktOrigNum = el.textContent;
        el.textContent = exact;
      }
    }
  });
}

function applyDisableAnimations() {
  const disabled = Boolean(settings.disableAnimations);
  document.documentElement.classList.toggle("kt-no-animations", disabled);
  if (disabled) {
    document.querySelectorAll(".kt-follow-bounce, .kt-search-bounce, .kt-accent-heart").forEach((el) => {
      el.classList.remove("kt-follow-bounce", "kt-search-bounce");
      if (el.classList.contains("kt-accent-heart")) el.remove();
    });
  }
}

/* Corner Clock with Hover X Remove Button */
function formatClockText() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function ensureClock() {
  if (!document.body) return;
  let clock = document.getElementById("kt-clock");
  if (!clock) {
    clock = document.createElement("div");
    clock.id = "kt-clock";

    const timeSpan = document.createElement("span");
    timeSpan.id = "kt-clock-time";

    const closeBtn = document.createElement("button");
    closeBtn.id = "kt-clock-close";
    closeBtn.type = "button";
    closeBtn.title = "Hide clock";
    closeBtn.setAttribute("aria-label", "Hide clock");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      chrome.storage.local.set({ clockEnabled: false });
      applySettings({ clockEnabled: false });
    });

    clock.appendChild(timeSpan);
    clock.appendChild(closeBtn);
    document.body.appendChild(clock);
  }
  const timeEl = document.getElementById("kt-clock-time");
  if (timeEl) timeEl.textContent = formatClockText();
}

setInterval(() => {
  const timeEl = document.getElementById("kt-clock-time");
  if (timeEl) timeEl.textContent = formatClockText();
  syncCommentsVisibility();
  syncPageTheme();
}, 1000);

/* User Badges + Native TikTok-integrated Top Toast (5s auto-hide + X button) */
const KT_USER_BADGES = {
  "girliijhsoi": {
    type: "beta",
    tag: "Beta",
    label: "Beta tester",
    reason: "the first beta tester"
  },
  "rudolf_the_tiktoker": {
    type: "owner",
    tag: "Creator",
    label: "Owner",
    reason: "the creator of KeroTok"
  },
  "eiprilanimations": {
    type: "joke",
    tag: "Easter Egg",
    label: "Secret Badge",
    reason: "if you read this, this badge havs to be a joke from owner ,but was missed to remove. if you see this pls texst to owner"
  }
};

function showSystemToast(info) {
  if (!document.body || !info) return;

  let container = document.getElementById("kt-badge-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "kt-badge-toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `kt-badge-toast kt-toast-${info.type || "owner"}`;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  const iconWrap = document.createElement("div");
  iconWrap.className = "kt-badge-toast-icon";
  if (info.type === "beta" || info.type === "owner" || info.type === "joke") {
    iconWrap.appendChild(createUserBadgeElement(info, true));
  } else {
    iconWrap.innerHTML = `<img src="${KT_LOGO_DATA_URI}" width="24" height="24" style="border-radius:6px;" alt="" />`;
  }

  const body = document.createElement("div");
  body.className = "kt-badge-toast-body";
  body.innerHTML = `
    <div class="kt-badge-toast-header">
      <span class="kt-badge-toast-title">${info.label}</span>
      ${info.tag ? `<span class="kt-badge-toast-tag">${info.tag}</span>` : ""}
    </div>
    <div class="kt-badge-toast-desc">${info.reason}</div>
  `;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "kt-badge-toast-close";
  closeBtn.title = "Close notification";
  closeBtn.setAttribute("aria-label", "Close notification");
  closeBtn.innerHTML = "&times;";

  let closed = false;
  const dismissToast = () => {
    if (closed) return;
    closed = true;
    toast.classList.remove("kt-toast-visible");
    toast.classList.add("kt-toast-leaving");
    setTimeout(() => {
      toast.remove();
      if (container && container.children.length === 0) {
        container.remove();
      }
    }, 280);
  };

  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dismissToast();
  });

  toast.appendChild(iconWrap);
  toast.appendChild(body);
  toast.appendChild(closeBtn);
  container.prepend(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("kt-toast-visible");
    });
  });

  setTimeout(dismissToast, 5000);
}

function createUserBadgeElement(badgeInfo, forToast = false) {
  const wrap = document.createElement(forToast ? "div" : "button");
  if (!forToast) {
    wrap.type = "button";
  }
  wrap.className = `kt-user-badge kt-badge-${badgeInfo.type}`;
  wrap.title = `${badgeInfo.label} — ${badgeInfo.reason}`;
  wrap.setAttribute("aria-label", `${badgeInfo.label}: ${badgeInfo.reason}`);

  if (badgeInfo.type === "beta") {
    wrap.innerHTML = `<svg viewBox="0 0 64 64" width="20" height="20" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#f36b24"/>
      <text x="32" y="27" text-anchor="middle" fill="#ffffff" font-family="'TikTok Sans', Arial, sans-serif" font-size="16" font-weight="600">Beta</text>
      <text x="32" y="46" text-anchor="middle" fill="#ffffff" font-family="'TikTok Sans', Arial, sans-serif" font-size="16" font-weight="600">tester</text>
    </svg>`;
  } else if (badgeInfo.type === "owner") {
    wrap.innerHTML = `<svg viewBox="0 0 64 64" width="20" height="20" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#ff274b"/>
      <rect x="13" y="17" width="38" height="30" rx="5" fill="none" stroke="#ffffff" stroke-width="4.2"/>
      <line x1="13" y1="24" x2="36" y2="24" stroke="#ffffff" stroke-width="3.6"/>
      <circle cx="19.5" cy="20.5" r="1.8" fill="#ffffff"/>
      <circle cx="24.5" cy="20.5" r="1.8" fill="#ffffff"/>
      <path d="M40 13.5 C42.8 13.5 45 15.7 45 18.5 L45 33.5 L40 41 L35 33.5 L35 18.5 C35 15.7 37.2 13.5 40 13.5 Z" fill="#ffffff" stroke="#ff274b" stroke-width="1.8"/>
    </svg>`;
  } else if (badgeInfo.type === "joke") {
    const iconUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAcn0lEQVR42rWbeZRd1XXmf+ecO725RpWqNJUEQgMgITHPgxmcBmw8dCexcWKnY8jCjo2JncTOShuclWGFJJ12jLsdG9uhHWIHY8CE0ThmMJMBGyGQhEZEaapSVamq3nDfHc45/cd9VSpJJTTgfm+dpbX0ql6ds8/e3/72t/cV1157Lb+OlxACISTWGuI4Io1jlONQqrTTOauPrp4+2zmrl0p7F8VSBc8PEEoiBGitiZOIsF5nYmyEfXsH2btnpxgZ3Mn46AhJHKEcB88PkFJhrcFa+2vZt/PrOniaJsRRDcf1mD2nn0VLV9iFi09m9tx+ym0d+EEOIRVGJxid4rgKC2hjkUJgpWh9l8AaS5LEtl4dY+/uHby1aR1b1q0Ru7ZvpVGbwPV8XM/DWvuuDSHejQdIqUjTmKgZ0tbexfJV57DirIvtvIUnkSsUscZgdEqapMRhRBLXKQWGvJ9jbLRBU0mKbW1YIdDWIKZ2lRlWKYXjOkiliJshe3Zs541XXhCv/eJZhna+jeN6eL7/rgxxXAYQUmKNodmo09bZzZkXXsnp519hu2bPwWhNGkcYawFBGkYom9DRbqiUXITjMjJcZSJVPPKDB0h1yjUf/RjK9TBGY61FCIDWoazGYpFS4nkBjutSHd/Hqy88LZ5/4hH27NiO5/s4josx5v9/CEipiJoNHNflovd+kAuuuM529cwhjpo0alWkFJmrRxGkdXraXbq7CqjAY6Qa8eIzr/DIvQ9w4198mYSUZx95kNnz57N0xSraO9tBCBKjW+EACIkQ2e3GcUQUhbhewAVXvd+uOu9SXnrqcfHUw/dT3TdCUCjCMXqDPLZYFzRqE8xdeBL//Za/tNddf5Mtt3VQr45jjMb3fDCgwyqVfMTSE4vMm1sgsYa7vnkv698c4JmfPc173n8NHR0drDz3LLy8z7bN63ECxb7REaJ6A8/1kFLCQQcRQmQgaDSN2gSO43DJNR+2N/75X9tTz7mQZqOOMRoh5a83BISUmDQlTVMuvPI6rrjueuv5Ac2wjhASKSVh2ECHDbpKktlzcuQLOQyCDesHGBxt8MN/uZvRnQP0zZ9HbWKCarXBJ754C6VKhUIhj1tu4//+w1fZvWkrn/j0zZS7O/FyAalJEFlMTP3LNKywxqCCACklL/70UfHo979LHEV4foAx+ohnU0uWLDmCy0vSOMJxPT788c9y6dW/aXWakMQxUiqUFJjmGHldpaMimL+oHddXNOKU1zfu4M5//BZ7B3bjey7PP/o4CxYv5uSLzmPVhedz4uqVCFdx7ze+y5yFCyjm8nz/m/8blfPxgxxd3d0IR2GwILPwk0JiEVgsOk3QWpAmCWmccMIpq25dtPzU27aue42JfSO4fnDEcHhHD5BSEkdNiuV2fvvGP7aLl6+iXh1HSJm5o6OIx6rk1SgLTurBcQO0TZACJuoJ//mTV7jzb/6ec668gn1Dw8zu6+Gca67ixNXL2fDyGzzz40c54eQlPP3gw5z7nktoRjHKU5xx6UUEQcC+XXtRXo5ipYM0TRAmQZoURwl8Yegs5bFoGvU69VrMRJjiVTpp6pi7v3a72L5xPbliEaP1sXtAdviIcnsXH//srbZ/8XLqtQmUUlmKkpJofIKiG9F/wiysJzEmRUqJQGKTlKDUwbPPPMsVH7qO0y67mMWrT2NsZIyxwRGeuOdeBt94k3kn9iM9xc+f+E/OvOoyzrv8Avw0pM2z9HUWCCTE9RqVwNKZF3S3e8zuLtDTWcCahJE944yPNEmaFscIaruHCfIFTr/08lvf3rrptqFdA3jv4AkzeoAQEp0m+Lk8v/e5r9h5C08irNeQSgEWIRzStIlfG6R/cRdOMSAxGtUCSgCbakbGUp547BkaAq7+yAe4/5t38/badaSuYMXpp/G1P/0K7//E9XzwMzfixwltgcAlxpUCK0BJgfI9hJS4ygUEEkFiU7ZvHWR0qI7VCsf1SXVCFEcUgjxRFON0taMKHt/+21vFwOaNBPn8jGnyEA8QQmCMQQrJ9Td9kROWrbg1rNcQrjPlGTpJyHlV5swvoaVAuhIBCFpMDlBSkUQx7b2LqbS1c9ftdzB33hwev+eHjOzZzZmXXczi1Ss47z0XMrfNpz0wODJBWHBchyAf4Ac+UjkIKdHW4AoYq4asW7MNEwIyj1TQjGOiKMb3faQQKNclDBvkKxWWrDr9tg2vvkx9YgLluodklhl4gCCJm3zg+k+x7LSzbLU6gXIcjAArJBgBZpwFfRUQUA/rBPjYA8EZgyVXdPCt5GfffxxlIj700evYvGE97eUKc+bN5/IrLyNPiNZNsBbXC/A8PyNBGFI0AoW1FlcodtYkn/36MHv3eNz8HsEJczT10ICFfL5AFDWJdEQunydwXKrDw3T1z7cfuuEPxb/c/hcY3UqR04wgD477sFHj9Auu4Nwr3mfrtSpKqexD20pDzQa93QGu5yEdByUdTGyQViE4ME05rkNHydLTU2btmlf5zO/egPICrvpv13Ha0gUEzWHSZhXX9ckXS3jeJK01LUOKjNggsWnMC3f8mD2/GuKX9R6+9JBg4zZNMXBxPZ8kifF8n0KlgnRdLGC0IazVOHH5SnvFf/0ocdREHpRKp0JACEGaxHTNnstv3fAFqxwnA46pHJzl3MA2mdNbxMiMrWEsOtVZcYJlOqEXCDwBc+bOpTB7DsVikfdfewUL5pbR4TiO75ArlZFKYK1ham9i/zcYBK7w2H73o8hnXuITN59G29wcD78u2TWkOb1fUshlBCkMQ8JmiB/4YCwpllylRBxHLFiy7NZdb229bc/b26cKqUNCwBjDlR/4GJWOLhr1KlKqaW4t0WlIuUMhHYHObIzruzTqIVprhDowDCZJVEebz6UXnUM+dylSj5MkEcW29oxDkN22FJNutv87rLU4ImDbT59l10PPEcydTfeKBXw+n2PznhEefDzilTUNLr+oE40hl8tl6RlBrDWq4GFUVl2C4Krf/BgDm98kajZRKgstOen6Udhg2Wlnc8qZF9iwUT/g8K3doGxMuexhsC08zkBPKkEURUhxKAW1WJTj0FYEE45kGkGpAtMOf1geIhTNZg23UmTFbTdwwg3vIzUCH8kNV5Ron1VhVBWxAnAccBVCKayARBiCchGhLUpI4mZIX/8ie+6VVxNHzalsJSdv3vV8LnzvB8hotMluY3IJi9Waogu+505t27YO6Ps+aZqgDyEcFoEgTmIaYZ18qUAQ5LJQOcBPZnhZ0CYlTmPmnLGSwkkLKS2eR5TGNOImi7sdyh3w5I6A8bpBida3CahFIX57Gdf3p7wqK6kjzrzsKrp7+0iSuFVbSEnUDFm66iz6l5xsoyhESAHCTi0hwOiUwBdIZAukJg2UUVQ/8GmGTRQq+zVAIUnimChsUilWcF3viLc+eXpHOERRE9/30KaJtk2iqIFyFEYb1q1/k7BeY3O9wovbDIFnieOEarOO317CKxfR1mTg1eInWqe0d3bbMy+9ijRuGcBai+O4nHXxezO3OBx3thYp7Yz3ZjH4vo/RmijM3EsAjRYolUvlVjaxLWg8/BtjUXjs2rOb2tg4nhNghcBYizWWQr5APpent7eXguOhBbyw3TA2FhEpKM3uplSpgDaHFE9CCOI45rTzL6a9q4c0SZBRs8ncRSfRf9LJNo6ah5SSYhq7Oxjhp78tlmKhQNhoYA2EYZNEJ5RKJayw025+Wmi16NPkF1urQTq4VvOv/3Q7b67fQk7kwGp0kqJcB6QhIaW3t5PZs3NIIdg0VmBEtNOzcA5OLkdqzYwl8WSm6+jutktPPzNLi0anLFt1FkEud0RF5YiVlaPIF/MMD+0FC8VC8QienokXxlhAooRPXBtneM29nDlrnB/d+S1eX78OY1SGU47Ctt6O0HSVBSaOGBs3bB1LMWhSM+n2h9kj2WUsP+MsXD/AKZTKnLjsNJu2QOGdBJF3Aq1MyhJoYVGewvGcqSpMtLLDJEPEgpQCKV0cHBwhqTaGqO3YQDzwHK7ewxlnLsTL7+LZf/sy4fmXsPSyD2OZFqJGM1rX5F3LLK/J9j1FHKVISI8g7EjSKGbOwhPs7HkLhNPXv5RZ804k1XFGRKaRH3uw+HAYBzDWooSLjZuk1ZC5nfORrVyiWzcmp9iEQAIJCfX6GOHwDratf5X+wjAi3INHinQCGo2IFcv7WLEkoaEHIB4Ht4ixmpL0+dWuKmsGEtrLDh8/u8L2XVWacRdS7jeAFTNsWFhSY8gViyw6+RScBe0RzvAa4uISpO8hFNg0nsopUxErJFqLVgoTU+Yx1uAIFx02+ZsbPsvAhk2sOP9s2nq6KXW00dbejpvz0QJ0nDAxMsbw4CBvbdjM6MBWTl3Zxmtrt3DaKf2sPq2XxYtnkcQpUkgaYZx5j4mJhjaRXzgHXzq8PVrn1nuqDCYFLuhucMGKNnrbGsRRk8BTU6FqsYfLsFigf9nJOCd37aCy4w6GxrsYqndSWvkbFOadjLUpmLSV8gRCSeIku83JSLE2I0RuCrd/+k947Hs/xPcC1r+8Bo1GCYXjOAgppjiDjlOMNcQYli/p47ILTiW1mi987VHu+qsPccryXuIoRQgy3t4SR+PhTfi9qwlDeODpCZ7aUSBQhotPylEoKE46oRtrOSpBVAA61fTMXYDT1x3YzjaPUn4vPdW3iPa8Rb15OabnbCh0o3wfaxKMSdBaorVBKtkCMCjIHP/j87dwz7fvYn5bF6lJyOVzGGn3b2hyU0Ig8gKlJNVayIlLuli+pIcXXxng6gsWc8bqRdmtS7H/560hTRKiiRAxOoxw21m+uI0FLzco+5LLV7URpRptQBytFioExmjypZJ1ynl44NFNzJvTxrKl3bhJk3z9QRqbf04tWMZwrYLXeyqVBUuJx+uE9ZhSOU9iNBVV4h/+8W+5/X99lVMK3aRJiiFBWzBGzIz6ZPlcWMGSk+ZSrca89+IlXHPlyRihSU1GXYUAkyZENo/qPoPOBWeQa68gsCzUER8/I2bh/A7KRWjEZr/RjknilziFnMuuPRNs2jzC8mUdSOVgEZQYp5S+QDlqUH3rFUzbjaTBbOphk0IppaxKPPb4I3zli18mJxWhSSk7DhiJOMJerLE4jqBvTjvGgnXFVFNEKZk1VBKBLa+ktPBs8t29CGExaYoUMLvd47ITI2quJooFx370aUaIE8EnPnY6N/7+mVRrlr1DTQA0Lkb6FLu76OuqUdx6Jwz9grGxBp4I2Pb2Zm75gz8kbka40mFf2MAIw8qTe4njOCuMxEyNCEWUQLHiM2tWnlTrDGqFQCpFqg06jaEwi87VV1PsmQsmwaZJlkYNOI5DIdA0xyewUmIxU/xg+vuoDGCBsKmxSpBqwYZ1I6TatooiS5pqUgNld4SeoXtwtjxANLqXP73pZt7ctoW8m6ORxoiCS9DdyfJVvZx9wULGx6sIBFIKsNOWUKTGUij7VNpzpMZkECEEE9UGjVoTpSRBRxeuUti4ibCilTwnsd1SqvgoTEaRRZbyDl5H3RkSQqATQb4gufCyBTiO3I9bkwTGOnge9JYH+D9//Wf8x0OP0OHkiNMYP8jx9W99g6/f9310kOOmmy/iN65dSrPZIAzTVtUlpgiatdDeUcT3PQSSMGzSbMbkcgGlUhGLwsn3gZmZzmItjnJwXe9gtnLsvcGscMmOaa1Fp/uZG0K0mhDZZ65yGR5t8L1//RGOEKTWgBR8/av/xAd/6yOMj+3mootWEHgT3PyFyzn9zAXc/6O1bN4wQppaXNfB9S1CChwnE1aS1FIo5kFIpFBYk4JbxG+bl9X5M5zPGMjlfMplQcNa3g0IOJlFpzTdrDU9WZxkfepJAMf3XV55divbdlcJpGKfjviTW27hI5/8OGONQcZef4hZpQm0cIijmEves5izzpnPml/t4pmntrFh3SDDwyE61bz6qwE2bBhm2cmdxFHW/rLCYq3GLc1C5TowaGZGVItyFMo1GJOgHMXxjgk4k4ez1mbxetgK3SIkDOwYIREWYVKW9y/i03/0KaLmKBOv/QQx8To2cJkMv0Y9RinJuRcs5Ozz+hnZW2f37hqDuycYHBxDJ3GmMk9ecwsL3MpcUB7CpjM6uBCSarXK6MgETvdc3s2MhCOQOK7E8V0ajUzWstPUSTEt9qyAYs5HWkkkNKtWr6a3bxGb1j6J3vsK5aKDMdNETSUwFhqN7IbbOgt09ZRZuXoOUgriWJMkaUt+axnCyeOW5mbF82FOJlWrBHc8UBLQHG8cSK0tG7fs4+FH38T3AuwB0DddnxPEccp5Z59Ab7lIbGHjpk3sfHsLi089F6/vMgZHnUNvTJDNAklJmlrCMKFej6lWI5LETKsyBdZoZNCNk+/OsGCGQwkhqU002DmmcTt6WiXX8YOAOm/ZvFvzBZ8//vNHOfGEHhYvaidJ9IxqitaatrYylXKOl159i407d/Hjf7+fbZu2UU5HWDjLINwZNjR5yBa/F9PWAd9vLUHfKvz2fqwxU5i0v+o0NBtNdu+oUpMlZN6bRKrjN8Bnfv+i2049qf3WFSvn4ecVPR15zNSYipxa1kpcz2f37nGKvuSTv3MJXfk8bYFGhbs4td+ho91HOJPuLKdudrKbLKbpc5MttCk3MQbpFij1n4/1SphMOWjto+UhZPyk0lZgeF8V47n7ecZxDHfFUVM4A0MRi+f6nHZKN/mcRzNMIMnSW0ZcxBQapAn09XXSDOHlFzfzhRsvRgmL4zns3rGXobF99Bb6sts7BL3FAeWomCqrW8UJFtcro9wyqZ38NJtAywYdBFJIlKuQUtBXCRiII0QuP61EP7rXpA66b+8QcuNAhNaQasMTT25h7aYRgoLfaiYcmguMMXR0FBnaW2Pn4Ai1sMHuPXtRDvT29mCnyWpySpcTB0bDDNKqQeNW5oGXR1iNI1yElYTVOlEUHVCCa62Z1ZWjjMXGHAcGWKSSDGx6E7l5V5PRiZRSwee5Fwb42I0/YO3GYXzfARRCuK3lIKXCGEu54nLTJy+krRKgbcbNkzQ5wL3DMGRiYmKGocYZQkGnuKV+cv3ntgQtg8Wwd+8w1WoNz/MOVfakoa/i4MQRSjoZXT7KUBAik+u3vrEWuXdfyrY9sbCp5nc/eharVs5h3euDeK4Pdpru2wKyrH1uqTXCqU6W47pIx8kk8Vbq9IMg6wlEMcaYqVm+gzObMBajAgonXgheAYwGkQ1bdHSWmdU3a5onTfMYLSiVfcoyYmJouKUCi6Nzf9dlZHCPeHvjBhxtLL/aVOfs5QXa233++e8/RBxDrZEctsYWQqCmxbi1hiCXo9EISXWa3ZgxdM+ahTGG6dF0ADQIgbEGv30+Tn42dpowK6Ui62Tbw8o6xlrKJQev1twPmkdlAI/Na19lYt8+pO9K3tgWMjhqhWxJRa5jjxBB02oEITIpRmSDjLt37aFWy6bHUm1aGmsGZtmalgah1YVSk/33g/oGB68DIdVai+dabFjHJOYdVe3puBSFDfHGL55HKYV0HMFoNeXFdTUCr1UFHhW3FAcsa8FRDuVyGaMnU5iY1pqagdaLLLU5uS6U8lqk5ligDDzPxcu1Jj+OcH5jDF4QsG3d6wxs3ogXBFlrzHMEz6wdY3QiFa6Sx1VgCgGp1iilsjb10SCztVjpokq9GOQxVbaT7p6Br54a0TlS7jfaiBefeAyT6sneILiOYNdwzJOvjhMEKlPxpYKpmbz9bs6UK7dWi/BYK3A8B8fzGNw9RNhoIqWDEKr1MzMtgRUuwitmZz+Czab1azMlx1pc6eLIfDadZuw73n6Qy7FpzStsfPUV/FYnTE5a0/ckj788ys7hWHjupCAijmFlr3w+T6XURmvK5R3iMusoaqsQ0kFw7IPOTA5UFYOWqnSE2I+a4sn77806VtPnA7L4Feyrptz39F4cJY6oqU0L79Zq5XRrcXMu+WLuiKBktAC3G0fmsebYKzrbmiwRNs1mhA/z+0ZrgnyeF3/yKG9tWIefy00RNrnfRSz5QPLc62P8/LUJkQ9ctBVImc0Ci8MUMQervZNG2LJxK42JMPsTdmYDam2pjjQyTV/IY5e3WhnGbaVLI8yMru/ncuzYslk8dd8P8QL/gNR6CMNwlODuJ3axfagpAs9itJmRuh5skP0eYMgXcgR+QFhvzDg2M5mPXVdQyNWoTYy0OtPHV9dpYw4a0Nr/N5RSxFEkHvzOP9Oo11DKObwBrAXHEYzXUu78j92Eol1IV6F1ClbPwGQOrx51z+7CCEMy1WecwQuURMc19rz+SyTi+Mv66d2n6f8HuL4vHr7rTratf2PGEQA5o+AYKDZtH+O7jw4h2+dDroh1M+HSpnErfuS0svcgZLfg+A6VzvI75nZjLIWCS5FtVN9+A2PlUZGZAzvWGYHKBiAP7FjnSwV+dt+/84ufPpYNTc8w/+AcdmN5j2eeW0u5o13cdPMf2LSZUt/9Knb8bURSRzcnWu5tD8jLIDGpIWyGFIuFqRrgcAcTCAqFmMaOp5BBgVLfiWgdH1U4iFaMp0YgWg9hTfYi88UST//4R+KJH9yNny8cUKUe1RMjxlhKpQIPP/QMd3zt+0LlZlFadCH+4ssQhe6MxRmNNSnWJFmIGI3VCYk2SOHsj0P5jqMVCBwCFTO+5WXG9oy2hrKPTtRItSXSIJVsZRLItQ7/8F3fwfX9dzSlcyTqWCzmefi++xnfNyw+9/nPUSjOt/UFHsG8MzBRY0q7U54iHH0bx1rseBNG38AicB2fZmSBFOUKOBxjtZKCF+HJmNRaMCYjPFIe1oOEhGZoiLREYFCuiyOVeOR73+GpB+7Fy+WmaobjfmjKGEO5UuG5p55j79BePvtHN4ulC5fYCUIkAjVVMGu89qXEScrQE/dQdgy+5/DSmiH+7o6f8ne3XktvT35GvXHSoY1pEhQkVjkkcUyzHpLL5XBdd0bcE0CcaKyU5ItFxoeHxYPf/gZrn3+WXKGwPyTe7UNTWmtK5RJbN27lS5//Ivc/dJ8IkAQItK5hTA1rm4BkYmgHNt2VaYNSMLBzkAvP7qevp0x82MO3BEol0a1xONd1KeTzh+cG1pJqTdNICpV23nzlJfGt2/6M1194lnyxeOBcwvGGwMFGyOVzxFHM1/7nHfzihZfE7/ze9SxduMTGxEQ6wghDsZwnySmssNQbIR+8ehWFIEe9NtEarj1c4mw9ICFdjLEIk43YOgfNJmVTZQbPdfHcgMG928TDj/wbv3z6CbCQK5SO6mGpYzbAZDgopSgWi7z0/Eu8sfYNLr/yMvG+D17LgtnzLThs3fIS4cQw5a4Cgefx0poBvnX3c3zkfau55LxFhM2Zp9GEkETNFC9J8XNiittPdq0mXdn3fRzpMbJvWDz+2EM8cP/DjI4Mk8sXWnvUx0QhnGPnHNlmCsUCWmvuv/fHPPWzZ7jg4vPEVe/9LxR0aLs6iniBx8DuOp/60n1sGR7kmstPQcgDhtAOocZRaCiYJHtcojXvlz0x6uFID9C8vWOHeOqp53ni8ScZGNhJPheQP8Zbf1cGmO4NQgrK5TLNsMmDP3qInz72MxYv7BOnzJecs7zTbtk6ROCm/NUN13LVhYuJmtGB/Ud7YCWZGoG1Es9xkE5WRjfjiF279rB+3ZvihRde5rU1b7Bv3zhB4FOplDDGHvfh4V0+PD09H0sp0VrTjGK0kZQKLrMqLv2zC1R8QW18n/3t61biyGkpzU5vi6WYoJfSsmsZGRtj5849YsvmbWxYv4mtW99idGQfFsjncziOMyW0vtvX/wN1ecOTlzkheQAAAABJRU5ErkJggg==";
    wrap.innerHTML = `<img src="${iconUrl}" alt="${badgeInfo.label}" />`;
  }

  if (!forToast) {
    wrap.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showSystemToast(badgeInfo);
      },
      true
    );
  }

  return wrap;
}

function normalizeHandle(raw) {
  if (!raw) return "";
  return raw.trim().replace(/^@+/, "").toLowerCase();
}

function extractHandleFromElement(el) {
  if (!el) return "";
  const href = el.getAttribute("href") || el.closest("a")?.getAttribute("href") || "";
  const hrefMatch = href.match(/\/@([a-zA-Z0-9._]+)/);
  if (hrefMatch) return normalizeHandle(hrefMatch[1]);

  const txt = (el.textContent || "").trim();
  const atMatch = txt.match(/^@?([a-zA-Z0-9._]{2,32})$/);
  if (atMatch) return normalizeHandle(atMatch[1]);

  return "";
}

function applyUserBadges() {
  const selectors = [
    '[data-e2e="user-title"]',
    '[data-e2e="user-subtitle"]',
    '[data-e2e="browse-username"]',
    '[data-e2e="video-author-uniqueid"]',
    '[data-e2e="comment-username-1"]',
    '[data-e2e="comment-username-2"]',
    'a[href^="/@"]'
  ];

  document.querySelectorAll(selectors.join(",")).forEach((el) => {
    if (
      el.closest("#kt-dock") ||
      el.closest("#kt-clock") ||
      el.closest("#kt-update-backdrop") ||
      el.closest("#kt-badge-toast-container")
    )
      return;
    if (el.querySelector("img, video")) return;

    const handle = extractHandleFromElement(el);
    const badgeInfo = KT_USER_BADGES[handle];
    if (!badgeInfo) return;

    const parentTarget = el.parentElement;
    if (el.dataset.ktBadged === badgeInfo.type) return;
    if (parentTarget && parentTarget.querySelector(`.kt-user-badge.kt-badge-${badgeInfo.type}`)) return;
    if (el.querySelector(`.kt-user-badge.kt-badge-${badgeInfo.type}`)) return;

    el.dataset.ktBadged = badgeInfo.type;
    const badgeEl = createUserBadgeElement(badgeInfo, false);
    el.appendChild(badgeEl);
  });
}

function initKeroTok() {
  chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
    applySettings(items);
    createDock();
    ensureClock();
    applyUserBadges();
    registerDraggableButtons();
    syncRemoteUpdateNotice();
  });

  if (document.body) {
    const observer = new MutationObserver(() => {
      applyCustomTabBranding();
      applyRemovedElements();
      classifyFeedItems();
      registerDraggableButtons();
      applyAccentToButtons();
      applyPlaybackSpeed();
      applyDynamicAudioToVideos();
      applyExactNumbers();
      applyUserBadges();
      syncCommentsVisibility();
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
  } else if (msg.type === "TRIGGER_DL_AUDIO_MP3") {
    downloadCurrentAudioMp3();
  } else if (msg.type === "RELOAD_TIKTOK_PAGE") {
    window.location.reload();
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKeroTok, { once: true });
} else {
  initKeroTok();
}
