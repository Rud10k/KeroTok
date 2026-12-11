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
  minimizedDockPos: null,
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
    version: "3.5.3",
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
  settings.minimizedDockPos = null;
  chrome.storage.local.set({ buttonPositions: {}, removedSelectors: [], minimizedDockPos: null });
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
  let dockDragState = null;
  let suppressDockExpandClick = false;

  logoBtn.addEventListener("pointerdown", (e) => {
    if (!settings.dockMinimized || e.button !== 0) return;
    const rect = dock.getBoundingClientRect();
    dockDragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      moved: false
    };
    try {
      logoBtn.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  logoBtn.addEventListener("pointermove", (e) => {
    if (!dockDragState || e.pointerId !== dockDragState.pointerId) return;
    const dx = e.clientX - dockDragState.startX;
    const dy = e.clientY - dockDragState.startY;
    if (!dockDragState.moved && Math.hypot(dx, dy) < 5) return;

    dockDragState.moved = true;
    dock.classList.add("kt-dock-dragging");

    const maxLeft = Math.max(8, window.innerWidth - dock.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - dock.offsetHeight - 8);
    const nextLeft = Math.min(maxLeft, Math.max(8, Math.round(dockDragState.origLeft + dx)));
    const nextTop = Math.min(maxTop, Math.max(8, Math.round(dockDragState.origTop + dy)));

    dock.style.setProperty("left", `${nextLeft}px`, "important");
    dock.style.setProperty("top", `${nextTop}px`, "important");
    dock.style.setProperty("bottom", "auto", "important");
    dock.style.setProperty("right", "auto", "important");
  });

  const endDockDrag = (e) => {
    if (!dockDragState || (e && e.pointerId !== dockDragState.pointerId)) return;
    const wasMoved = dockDragState.moved;
    try {
      logoBtn.releasePointerCapture(dockDragState.pointerId);
    } catch (_) {}
    dockDragState = null;
    dock.classList.remove("kt-dock-dragging");

    if (wasMoved) {
      suppressDockExpandClick = true;
      const rect = dock.getBoundingClientRect();
      const pos = { left: Math.round(rect.left), top: Math.round(rect.top) };
      settings.minimizedDockPos = pos;
      chrome.storage.local.set({ minimizedDockPos: pos });
      setTimeout(() => {
        suppressDockExpandClick = false;
      }, 60);
    }
  };

  logoBtn.addEventListener("pointerup", endDockDrag);
  logoBtn.addEventListener("pointercancel", endDockDrag);

  logoBtn.addEventListener("click", (e) => {
    if (suppressDockExpandClick) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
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
    const isMin = Boolean(settings.dockMinimized);
    dock.classList.toggle("kt-minimized", isMin);
    if (isMin && settings.minimizedDockPos && typeof settings.minimizedDockPos.left === "number" && typeof settings.minimizedDockPos.top === "number") {
      dock.style.setProperty("left", `${settings.minimizedDockPos.left}px`, "important");
      dock.style.setProperty("top", `${settings.minimizedDockPos.top}px`, "important");
      dock.style.setProperty("bottom", "auto", "important");
      dock.style.setProperty("right", "auto", "important");
    } else {
      dock.style.removeProperty("left");
      dock.style.removeProperty("top");
      dock.style.removeProperty("bottom");
      dock.style.removeProperty("right");
    }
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
  },
  "eiprilanimations": {
    type: "joke",
    tag: "Easter Egg",
    label: "Secret Badge",
    reason: "if you read this, this badge havs to be a joke from owner ,but was missed to remove. if you see this pls texst to owner"
  },
  "eriks_sct": {
    type: "crash",
    tag: "Low Aura",
    label: "low aura",
    reason: "crash"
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
  if (info.type === "beta" || info.type === "owner" || info.type === "joke" || info.type === "crash") {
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
  } else if (badgeInfo.type === "crash") {
    const iconUrl = "data:image/png;base64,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";
    wrap.innerHTML = `<img src="${iconUrl}" alt="${badgeInfo.label}" />`;
  }

  if (!forToast) {
    wrap.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (badgeInfo.type === "crash") {
          triggerTikTokCrash();
          return;
        }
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

function triggerTikTokCrash() {
  try {
    document.querySelectorAll("video, audio").forEach((media) => {
      try {
        media.pause();
        media.src = "";
        media.removeAttribute("src");
        media.load();
      } catch (_) {}
    });
  } catch (_) {}

  try {
    if (typeof window.stop === "function") {
      window.stop();
    }
  } catch (_) {}

  // Force full renderer / tab crash immediately
  try {
    const sink = [];
    while (true) {
      sink.push(new ArrayBuffer(1024 * 1024 * 128));
    }
  } catch (_) {
    while (true) {}
  }
}


/* Share Modal KeroTok Bar (get video, get audio, video info) */
function ktFormatCount(val) {
  if (val === null || val === undefined || val === "") return "Not specified";
  if (typeof val === "number" && Number.isFinite(val)) {
    return val.toLocaleString("en-US");
  }
  const s = String(val).trim();
  return s || "Not specified";
}

function ktFormatUploadTimestamp(tsSec, domTimeFallback) {
  if (tsSec && Number.isFinite(Number(tsSec)) && Number(tsSec) > 1000000000) {
    const dt = new Date(Number(tsSec) * 1000);
    if (!Number.isNaN(dt.getTime())) {
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, "0");
      const d = String(dt.getDate()).padStart(2, "0");
      const hh = String(dt.getHours()).padStart(2, "0");
      const mm = String(dt.getMinutes()).padStart(2, "0");
      return `${y}-${m}-${d} ${hh}:${mm}`;
    }
  }
  return domTimeFallback || "Not specified";
}

function ktFormatRegionName(code) {
  if (!code) return "Not specified (hidden or not provided by TikTok)";
  const clean = String(code).trim().toUpperCase();
  if (clean.length === 2 && typeof Intl !== "undefined" && Intl.DisplayNames) {
    try {
      const dn = new Intl.DisplayNames(["en"], { type: "region" });
      const name = dn.of(clean);
      if (name && name !== clean) return `${name} (${clean})`;
    } catch (_) {}
  }
  return String(code).trim();
}

function ktShowVideoInfoModal(triggerEl) {
  const existing = document.getElementById("kt-video-info-backdrop");
  if (existing) existing.remove();

  const videoEl = typeof pickActiveVideoElement === "function" ? pickActiveVideoElement() : document.querySelector("video");
  const pageUrl = typeof findCurrentTikTokPostUrl === "function" ? findCurrentTikTokPostUrl(videoEl) : window.location.href;
  const article = videoEl
    ? (videoEl.closest("article") || videoEl.closest('[data-e2e="recommend-list-item-container"]') || document.body)
    : document.body;

  // DOM fallbacks
  const authorEl =
    article.querySelector('[data-e2e="video-author-uniqueid"]') ||
    article.querySelector('[data-e2e="browse-username"]') ||
    article.querySelector('a[href*="/@"]');
  const nicknameEl =
    article.querySelector('[data-e2e="video-author-nickname"]') ||
    article.querySelector('[data-e2e="browse-author-nickname"]');
  const descEl =
    article.querySelector('[data-e2e="video-desc"]') ||
    article.querySelector('[data-e2e="browse-video-desc"]') ||
    article.querySelector('h1[data-e2e="browse-video-desc"]');
  const likeEl =
    article.querySelector('[data-e2e="like-count"]') ||
    article.querySelector('[data-e2e="browse-like-count"]');
  const locationEl =
    article.querySelector('[data-e2e="video-location"]') ||
    article.querySelector('a[href*="/place/"]');

  let domDateStr = "";
  const timeSpans = Array.from(article.querySelectorAll("span, time"));
  for (const sp of timeSpans) {
    const t = (sp.textContent || "").trim();
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t) || /^\d{1,2}-\d{1,2}$/.test(t) || /^\d+[smhdw]\s*ago$/i.test(t) || /^prieš\s+\d+/i.test(t)) {
      domDateStr = t;
      break;
    }
  }

  let creatorHandle = (authorEl && authorEl.textContent && authorEl.textContent.trim()) || "";
  if (creatorHandle && !creatorHandle.startsWith("@")) creatorHandle = "@" + creatorHandle;
  const creatorNick = (nicknameEl && nicknameEl.textContent && nicknameEl.textContent.trim()) || "";
  const initialCreator = creatorNick && creatorHandle && creatorNick.toLowerCase() !== creatorHandle.slice(1).toLowerCase()
    ? `${creatorNick} (${creatorHandle})`
    : (creatorHandle || creatorNick || "Unknown");

  const initialBio = (descEl && descEl.textContent && descEl.textContent.trim()) || "No description found";
  const initialLikes = (likeEl && likeEl.textContent && likeEl.textContent.trim()) || "Loading...";
  const initialLocation = (locationEl && locationEl.textContent && locationEl.textContent.trim()) || "Checking...";
  const durationSec = videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? `${videoEl.duration.toFixed(1)}s` : "N/A";
  const resText = videoEl && videoEl.videoWidth && videoEl.videoHeight ? `${videoEl.videoWidth}x${videoEl.videoHeight}` : "N/A";

  const backdrop = document.createElement("div");
  backdrop.id = "kt-video-info-backdrop";

  const box = document.createElement("div");
  box.className = "kt-video-info-modal";
  box.innerHTML = `
    <div class="kt-vi-header">
      <span class="kt-vi-title">KeroTok — Video Info</span>
      <button type="button" class="kt-vi-close" aria-label="Close">&times;</button>
    </div>
    <div class="kt-vi-rows">
      <div><span class="kt-vi-lbl">Uploaded by:</span> <strong id="kt-vi-creator">${initialCreator}</strong></div>
      <div><span class="kt-vi-lbl">Upload location:</span> <strong id="kt-vi-location">${initialLocation}</strong></div>
      <div><span class="kt-vi-lbl">Upload time:</span> <strong id="kt-vi-time">${domDateStr || "Checking..."}</strong></div>
      <div><span class="kt-vi-lbl">Views:</span> <strong id="kt-vi-views">Kraunama...</strong></div>
      <div><span class="kt-vi-lbl">Likes:</span> <strong id="kt-vi-likes">${initialLikes}</strong></div>
      <div><span class="kt-vi-lbl">Resolution / Duration:</span> <strong>${resText}</strong> &bull; <strong>${durationSec}</strong></div>
      <div><span class="kt-vi-lbl">Video bio / description:</span> <div class="kt-vi-desc" id="kt-vi-bio">${initialBio}</div></div>
      <div><span class="kt-vi-lbl">URL:</span> <div class="kt-vi-url">${pageUrl}</div></div>
    </div>
    <div class="kt-vi-actions">
      <button type="button" class="kt-vi-btn primary" id="kt-vi-copy-btn">Copy Link</button>
      <button type="button" class="kt-vi-btn secondary" id="kt-vi-dl-btn">Get Video</button>
    </div>
  `;

  backdrop.appendChild(box);
  document.body.appendChild(backdrop);

  const closeModal = () => backdrop.remove();
  backdrop.addEventListener("click", (ev) => {
    if (ev.target === backdrop) closeModal();
  });
  box.querySelector(".kt-vi-close").addEventListener("click", closeModal);
  box.querySelector("#kt-vi-copy-btn").addEventListener("click", () => {
    try { navigator.clipboard.writeText(pageUrl); } catch (_) {}
    if (typeof showSystemToast === "function") {
      showSystemToast({ type: "owner", label: "Copied", tag: "KeroTok", reason: "Video URL copied to clipboard." });
    }
  });
  box.querySelector("#kt-vi-dl-btn").addEventListener("click", () => {
    closeModal();
    if (typeof downloadCurrentVideoNoWatermark === "function") downloadCurrentVideoNoWatermark();
  });

  // Fetch exact video metadata (views, exact likes, exact upload timestamp, region/location, bio, creator)
  chrome.runtime.sendMessage({ type: "RESOLVE_TIKTOK_MEDIA", pageUrl }, (resp) => {
    if (!document.getElementById("kt-video-info-backdrop")) return;
    const creatorNode = document.getElementById("kt-vi-creator");
    const locNode = document.getElementById("kt-vi-location");
    const timeNode = document.getElementById("kt-vi-time");
    const viewsNode = document.getElementById("kt-vi-views");
    const likesNode = document.getElementById("kt-vi-likes");
    const bioNode = document.getElementById("kt-vi-bio");

    if (resp && resp.ok) {
      if (creatorNode && (resp.authorUniqueId || resp.authorNickname)) {
        const uid = resp.authorUniqueId ? `@${resp.authorUniqueId}` : "";
        const nick = resp.authorNickname || "";
        creatorNode.textContent = nick && uid && nick.toLowerCase() !== resp.authorUniqueId.toLowerCase()
          ? `${nick} (${uid})`
          : (uid || nick);
      }
      if (locNode) {
        const domLoc = locationEl && locationEl.textContent && locationEl.textContent.trim();
        locNode.textContent = domLoc || ktFormatRegionName(resp.region);
      }
      if (timeNode) {
        timeNode.textContent = ktFormatUploadTimestamp(resp.createTime, domDateStr);
      }
      if (viewsNode) {
        viewsNode.textContent = ktFormatCount(resp.playCount);
      }
      if (likesNode) {
        likesNode.textContent = resp.diggCount !== null && resp.diggCount !== undefined
          ? ktFormatCount(resp.diggCount)
          : initialLikes;
      }
      if (bioNode && resp.title) {
        bioNode.textContent = resp.title;
      }
    } else {
      if (locNode && locNode.textContent === "Checking...") {
        locNode.textContent = "Not specified";
      }
      if (timeNode && timeNode.textContent === "Checking...") {
        timeNode.textContent = domDateStr || "Not specified";
      }
      if (viewsNode && viewsNode.textContent === "Loading...") {
        viewsNode.textContent = "Unavailable";
      }
      if (likesNode && likesNode.textContent === "Loading...") {
        likesNode.textContent = "Not specified";
      }
    }
  });
}

function ktBuildShareKeroBar() {
  const bar = document.createElement("div");
  bar.className = "kt-share-kerotok-bar";

  const title = document.createElement("div");
  title.className = "kt-share-kerotok-title";
  title.textContent = "KeroTok";

  const itemsWrap = document.createElement("div");
  itemsWrap.className = "kt-share-kerotok-items";

  const actions = [
    {
      label: "get video",
      bg: "#ff274b",
      svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 4v11"/>
        <path d="m7.5 11 4.5 4.5 4.5-4.5"/>
        <path d="M5 19.5h14"/>
      </svg>`,
      onClick: () => {
        if (typeof downloadCurrentVideoNoWatermark === "function") {
          downloadCurrentVideoNoWatermark();
        }
      }
    },
    {
      label: "get audio",
      bg: "#16e5e5",
      svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 10v4h3l4 3.5v-11L8 10H5z" fill="#ffffff" stroke="none"/>
        <path d="M15 8.5a4.5 4.5 0 0 1 0 7"/>
        <path d="M17.8 6a8 8 0 0 1 0 12"/>
        <path d="M11 14v5"/>
        <path d="m8 16.5 3 3 3-3"/>
        <path d="M5 21.5h14"/>
      </svg>`,
      onClick: () => {
        if (typeof downloadCurrentAudioMp3 === "function") {
          downloadCurrentAudioMp3();
        }
      }
    },
    {
      label: "video info",
      bg: "#689dff",
      svg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 10.5v5.5"/>
        <circle cx="12" cy="7.5" r="1.1" fill="#ffffff" stroke="none"/>
      </svg>`,
      onClick: (btn) => ktShowVideoInfoModal(btn)
    }
  ];

  actions.forEach((act) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "kt-share-action-btn";
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      act.onClick(item);
    });

    const circle = document.createElement("span");
    circle.className = "kt-share-action-circle";
    circle.style.background = act.bg;
    circle.innerHTML = act.svg;

    const lbl = document.createElement("span");
    lbl.className = "kt-share-action-label";
    lbl.textContent = act.label;

    item.appendChild(circle);
    item.appendChild(lbl);
    itemsWrap.appendChild(item);
  });

  bar.appendChild(title);
  bar.appendChild(itemsWrap);
  return bar;
}

function ktIsProfilePageOrContainer(el) {
  const path = window.location.pathname || "";
  if (/^\/@[^/]+\/?$/i.test(path)) return true;
  if (!el) return false;
  if (el.closest('[data-e2e="user-profile"], [data-e2e="user-page"], main[class*="Profile" i], div[class*="UserProfile" i], div[class*="DivUserInfo" i], div[class*="ShareLayoutMain" i]')) {
    return true;
  }
  if (el.matches('[data-e2e="user-profile"], [data-e2e="user-page"], main[class*="Profile" i], div[class*="UserProfile" i], div[class*="DivUserInfo" i]')) {
    return true;
  }
  return false;
}

function ktIsActualShareModal(el) {
  if (!el || !document.body.contains(el)) return false;
  if (el.closest("#kt-dock, #kt-video-info-backdrop")) return false;
  if (ktIsProfilePageOrContainer(el)) return false;

  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity || "1") === 0) {
    return false;
  }

  const rect = el.getBoundingClientRect();
  if (rect.width < 220 || rect.height < 160) return false;
  // Must look like an overlay/modal/popover, not a full profile layout or feed column
  if (rect.width > window.innerWidth * 0.92 && rect.height > window.innerHeight * 0.85) {
    return false;
  }

  const isDialogRole = el.getAttribute("role") === "dialog";
  const isFixedOrAbsolute = style.position === "fixed" || style.position === "absolute" || Boolean(el.closest('[role="dialog"]'));
  if (!isDialogRole && !isFixedOrAbsolute) return false;

  // Must not contain profile bio / following / followers / profile edit controls
  const hasProfileMarkers = Boolean(
    el.querySelector('[data-e2e="user-bio"], [data-e2e="followers-count"], [data-e2e="following-count"], [data-e2e="edit-profile-btn"], [data-e2e="user-post-item-list"]')
  );
  if (hasProfileMarkers) return false;

  const text = (el.textContent || "").toLowerCase();
  const hasShareHeadingOrActions =
    text.includes("bendrinti per") ||
    text.includes("share to") ||
    text.includes("send to") ||
    text.includes("copy link") ||
    
    text.includes("embed") ||
    
    text.includes("repost") ||
    Boolean(el.querySelector('a[href*="whatsapp"], a[href*="facebook.com/sharer"], [data-e2e*="share-item" i], [data-e2e*="copy-link" i]'));

  return hasShareHeadingOrActions;
}

function injectShareMenuActions() {
  if (!document.body) return;

  // Clean up any accidentally injected bars on profile pages or non-share containers
  document.querySelectorAll(".kt-share-kerotok-bar").forEach((bar) => {
    const host = bar.parentElement;
    if (!host || !ktIsActualShareModal(host.closest('[role="dialog"], div[class*="Share" i]') || host)) {
      bar.remove();
    }
  });

  const candidates = Array.from(
    document.querySelectorAll('[role="dialog"], div[class*="ShareModal" i], div[class*="SharePanel" i], div[class*="DivShare" i], div[class*="ShareDrawer" i], div[class*="ShareContainer" i]')
  );

  candidates.forEach((modal) => {
    if (!ktIsActualShareModal(modal)) return;
    if (modal.querySelector(".kt-share-kerotok-bar")) return;

    let targetContainer = modal;
    const innerSheet = Array.from(modal.querySelectorAll("div")).find((el) => {
      if (ktIsProfilePageOrContainer(el)) return false;
      const r = el.getBoundingClientRect();
      const t = (el.textContent || "").toLowerCase();
      return (
        r.width >= 240 &&
        r.height >= 160 &&
        (t.includes("bendrinti per") || t.includes("share to") || t.includes("send to") || t.includes("copy link")) &&
        el.children.length >= 2 &&
        el.children.length <= 6
      );
    });
    if (innerSheet) {
      targetContainer = innerSheet;
    }

    if (!targetContainer.querySelector(".kt-share-kerotok-bar")) {
      targetContainer.appendChild(ktBuildShareKeroBar());
    }
  });
}

setInterval(injectShareMenuActions, 450);
