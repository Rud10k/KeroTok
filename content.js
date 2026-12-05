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
    version: "3.5.0",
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

function ensureTikTokSansInPage() {
  if (document.getElementById("kt-tiktok-sans-link")) return;
  const link = document.createElement("link");
  link.id = "kt-tiktok-sans-link";
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=TikTok+Sans:opsz,wght@12..36,400;12..36,500;12..36,600;12..36,700;12..36,800&display=swap";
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
        !target.closest("#kt-badge-toast-container")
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
        !target.closest("#kt-badge-toast-container")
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
    type: "owner",
    tag: "KeroTok",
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

async function downloadCurrentVideoNoWatermark() {
  const videoEl = pickActiveVideoElement();
  const postUrl = findCurrentTikTokPostUrl(videoEl);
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

async function downloadCurrentAudioMp3() {
  const videoEl = pickActiveVideoElement();
  const postUrl = findCurrentTikTokPostUrl(videoEl);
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
function createDock() {
  if (!document.body || document.getElementById("kt-dock")) return;

  const dock = document.createElement("div");
  dock.id = "kt-dock";

  const logoBtn = document.createElement("button");
  logoBtn.id = "kt-dock-logo-btn";
  logoBtn.type = "button";
  logoBtn.title = "Expand KeroTok controls";
  logoBtn.innerHTML = `<img src="${KT_LOGO_DATA_URI}" alt="KeroTok" />`;
  logoBtn.addEventListener("click", () => {
    chrome.storage.local.set({ dockMinimized: false });
    applySettings({ dockMinimized: false });
  });

  const brand = document.createElement("span");
  brand.className = "kt-brand";
  brand.textContent = "KeroTok";

  const dragBtn = document.createElement("button");
  dragBtn.id = "kt-dock-drag";
  dragBtn.type = "button";
  dragBtn.textContent = "UI Edit: OFF";
  dragBtn.addEventListener("click", () => {
    const next = !settings.editMode;
    const patch = { editMode: next, removeMode: next ? false : settings.removeMode };
    chrome.storage.local.set(patch);
    applySettings(patch);
  });

  const remBtn = document.createElement("button");
  remBtn.id = "kt-dock-remove";
  remBtn.type = "button";
  remBtn.textContent = "Remove UI: OFF";
  remBtn.addEventListener("click", () => {
    const next = !settings.removeMode;
    const patch = { removeMode: next, editMode: next ? false : settings.editMode };
    chrome.storage.local.set(patch);
    applySettings(patch);
  });

  const dlBtn = document.createElement("button");
  dlBtn.type = "button";
  dlBtn.className = "kt-dl-btn";
  dlBtn.title = "Download video without watermark";
  dlBtn.textContent = "DL No WM";
  dlBtn.addEventListener("click", () => downloadCurrentVideoNoWatermark());

  const mp3Btn = document.createElement("button");
  mp3Btn.type = "button";
  mp3Btn.className = "kt-mp3-btn";
  mp3Btn.title = "Download audio as MP3";
  mp3Btn.textContent = "DL MP3";
  mp3Btn.addEventListener("click", () => downloadCurrentAudioMp3());

  const tabPlayBtn = document.createElement("button");
  tabPlayBtn.id = "kt-dock-tab-play";
  tabPlayBtn.type = "button";
  tabPlayBtn.textContent = "Keep Playing: OFF";
  tabPlayBtn.addEventListener("click", () => {
    const next = !settings.preventTabPause;
    chrome.storage.local.set({ preventTabPause: next });
    applySettings({ preventTabPause: next });
  });

  const dynAudioBtn = document.createElement("button");
  dynAudioBtn.id = "kt-dock-dyn-audio";
  dynAudioBtn.type = "button";
  dynAudioBtn.textContent = "Dynamic Audio: OFF";
  dynAudioBtn.addEventListener("click", () => {
    const next = !settings.dynamicAudio;
    chrome.storage.local.set({ dynamicAudio: next });
    applySettings({ dynamicAudio: next });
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

  const minBtn = document.createElement("button");
  minBtn.type = "button";
  minBtn.className = "kt-min-btn";
  minBtn.title = "Minimize to KeroTok logo";
  minBtn.textContent = "Minimize";
  minBtn.addEventListener("click", () => {
    chrome.storage.local.set({ dockMinimized: true });
    applySettings({ dockMinimized: true });
  });

  const hideBtn = document.createElement("button");
  hideBtn.type = "button";
  hideBtn.className = "kt-hide-btn";
  hideBtn.title = "Hide corner UI";
  hideBtn.textContent = "Hide";
  hideBtn.addEventListener("click", () => {
    chrome.storage.local.set({ dockHidden: true });
    applySettings({ dockHidden: true });
  });

  dock.appendChild(logoBtn);
  dock.appendChild(brand);
  dock.appendChild(dragBtn);
  dock.appendChild(remBtn);
  dock.appendChild(dlBtn);
  dock.appendChild(mp3Btn);
  dock.appendChild(tabPlayBtn);
  dock.appendChild(dynAudioBtn);
  dock.appendChild(autoBtn);
  dock.appendChild(cleanBtn);
  dock.appendChild(speedWrap);
  dock.appendChild(resetBtn);
  dock.appendChild(minBtn);
  dock.appendChild(hideBtn);

  document.body.appendChild(dock);
  updateDockUI();
}

function updateDockUI() {
  const dock = document.getElementById("kt-dock");
  const dragBtn = document.getElementById("kt-dock-drag");
  const remBtn = document.getElementById("kt-dock-remove");
  const tabPlayBtn = document.getElementById("kt-dock-tab-play");
  const dynAudioBtn = document.getElementById("kt-dock-dyn-audio");
  const autoBtn = document.getElementById("kt-dock-auto");
  const cleanBtn = document.getElementById("kt-dock-clean");
  const speedSlider = document.getElementById("kt-dock-speed-slider");
  const speedLabel = document.getElementById("kt-dock-speed-label");

  if (dock) {
    dock.classList.toggle("kt-minimized", Boolean(settings.dockMinimized));
  }
  if (dragBtn) {
    dragBtn.textContent = settings.editMode ? "UI Edit: ON" : "UI Edit: OFF";
    dragBtn.classList.toggle("active", Boolean(settings.editMode));
  }
  if (remBtn) {
    remBtn.textContent = settings.removeMode ? "Remove UI: ON" : "Remove UI: OFF";
    remBtn.classList.toggle("active", Boolean(settings.removeMode));
  }
  if (tabPlayBtn) {
    tabPlayBtn.textContent = settings.preventTabPause ? "Keep Playing: ON" : "Keep Playing: OFF";
    tabPlayBtn.classList.toggle("active", Boolean(settings.preventTabPause));
  }
  if (dynAudioBtn) {
    dynAudioBtn.textContent = settings.dynamicAudio ? "Dynamic Audio: ON" : "Dynamic Audio: OFF";
    dynAudioBtn.classList.toggle("active", Boolean(settings.dynamicAudio));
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
  if (info.type === "beta" || info.type === "owner") {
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
  ensureTikTokSansInPage();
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
