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
    version: "3.4.1",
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
        if (!el.closest("#kt-dock") && !el.closest("#kt-update-backdrop")) {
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
  applyAccentToButtons(activeAccent);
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
        !target.closest("#kt-update-backdrop")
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
        !target.closest("#kt-update-backdrop")
      ) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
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
      "KeroTok: TikTok currently uses a stream (blob) source. If a direct MP4 URL is unavailable in the browser, use an external no-watermark tool."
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

  const metaBtn = document.createElement("button");
  metaBtn.id = "kt-dock-meta";
  metaBtn.type = "button";
  metaBtn.textContent = "Hide Title/Desc";
  metaBtn.addEventListener("click", () => {
    const next = !settings.hideVideoMeta;
    chrome.storage.local.set({ hideVideoMeta: next });
    applySettings({ hideVideoMeta: next });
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

  const dlBtn = document.createElement("button");
  dlBtn.type = "button";
  dlBtn.className = "kt-dl-btn";
  dlBtn.title = "Download video without watermark";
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

  const exactNumBtn = document.createElement("button");
  exactNumBtn.id = "kt-dock-exact-num";
  exactNumBtn.type = "button";
  exactNumBtn.textContent = "Exact Numbers: OFF";
  exactNumBtn.addEventListener("click", () => {
    const next = !settings.noNumberRounding;
    chrome.storage.local.set({ noNumberRounding: next });
    applySettings({ noNumberRounding: next });
  });

  const noAnimBtn = document.createElement("button");
  noAnimBtn.id = "kt-dock-no-anim";
  noAnimBtn.type = "button";
  noAnimBtn.textContent = "No Animations: OFF";
  noAnimBtn.addEventListener("click", () => {
    const next = !settings.disableAnimations;
    chrome.storage.local.set({ disableAnimations: next });
    applySettings({ disableAnimations: next });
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
  hideBtn.title = "Hide corner UI";
  hideBtn.textContent = "Hide UI";
  hideBtn.addEventListener("click", () => {
    chrome.storage.local.set({ dockHidden: true });
    applySettings({ dockHidden: true });
  });

  dock.appendChild(brand);
  dock.appendChild(dragBtn);
  dock.appendChild(remBtn);
  dock.appendChild(metaBtn);
  dock.appendChild(liveBtn);
  dock.appendChild(vidBtn);
  dock.appendChild(photoBtn);
  dock.appendChild(bigVidBtn);
  dock.appendChild(dlBtn);
  dock.appendChild(autoBtn);
  dock.appendChild(exactNumBtn);
  dock.appendChild(noAnimBtn);
  dock.appendChild(cleanBtn);
  dock.appendChild(speedWrap);
  dock.appendChild(resetBtn);
  dock.appendChild(hideBtn);
  document.body.appendChild(dock);
  updateDockUI();
}

function updateDockUI() {
  const dragBtn = document.getElementById("kt-dock-drag");
  const remBtn = document.getElementById("kt-dock-remove");
  const metaBtn = document.getElementById("kt-dock-meta");
  const liveBtn = document.getElementById("kt-dock-live");
  const vidBtn = document.getElementById("kt-dock-vid");
  const photoBtn = document.getElementById("kt-dock-photo");
  const bigVidBtn = document.getElementById("kt-dock-big-video");
  const autoBtn = document.getElementById("kt-dock-auto");
  const exactNumBtn = document.getElementById("kt-dock-exact-num");
  const noAnimBtn = document.getElementById("kt-dock-no-anim");
  const cleanBtn = document.getElementById("kt-dock-clean");
  const speedSlider = document.getElementById("kt-dock-speed-slider");
  const speedLabel = document.getElementById("kt-dock-speed-label");

  if (dragBtn) {
    dragBtn.textContent = settings.editMode ? "UI Edit: ON" : "UI Edit: OFF";
    dragBtn.classList.toggle("active", Boolean(settings.editMode));
  }
  if (remBtn) {
    remBtn.textContent = settings.removeMode ? "Remove UI: ON" : "Remove UI: OFF";
    remBtn.classList.toggle("active", Boolean(settings.removeMode));
  }
  if (metaBtn) {
    metaBtn.textContent = settings.hideVideoMeta ? "Title/Desc: Hidden" : "Hide Title/Desc";
    metaBtn.classList.toggle("active", Boolean(settings.hideVideoMeta));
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
  if (autoBtn) {
    autoBtn.textContent = settings.autoScroll ? "Auto Scroll: ON" : "Auto Scroll: OFF";
    autoBtn.classList.toggle("active", Boolean(settings.autoScroll));
  }
  if (exactNumBtn) {
    exactNumBtn.textContent = settings.noNumberRounding ? "Exact Numbers: ON" : "Exact Numbers: OFF";
    exactNumBtn.classList.toggle("active", Boolean(settings.noNumberRounding));
  }
  if (noAnimBtn) {
    noAnimBtn.textContent = settings.disableAnimations ? "No Animations: ON" : "No Animations: OFF";
    noAnimBtn.classList.toggle("active", Boolean(settings.disableAnimations));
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
      applyExactNumbers();
      applyUserBadges();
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


function formatExactNumberStr(rawText) {
  if (!rawText) return null;
  const t = rawText.trim();
  const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(k|m|b|tūkst\.?|mln\.?|mlrd\.?)\+?$/i);
  if (!m) return null;
  const numPart = parseFloat(m[1].replace(",", "."));
  if (Number.isNaN(numPart)) return null;
  const suffix = m[2].toLowerCase();
  let mult = 1;
  if (suffix === "k" || suffix.startsWith("tūkst")) mult = 1000;
  else if (suffix === "m" || suffix.startsWith("mln")) mult = 1000000;
  else if (suffix === "b" || suffix.startsWith("mlrd")) mult = 1000000000;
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
    document.body.appendChild(clock);
  }
  clock.textContent = formatClockText();
}

setInterval(() => {
  const clock = document.getElementById("kt-clock");
  if (clock) clock.textContent = formatClockText();
}, 1000);


const KT_USER_BADGES = {
  "girliijhsoi": {
    type: "beta",
    label: "Beta tester",
    reason: "the first beta tester"
  },
  "rudolf_the_tiktoker": {
    type: "owner",
    label: "Owner",
    reason: "the creator of KeroTok"
  }
};

function showBadgeToast(badgeInfo) {
  if (!document.body || !badgeInfo) return;

  let container = document.getElementById("kt-badge-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "kt-badge-toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `kt-badge-toast kt-toast-${badgeInfo.type}`;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <div class="kt-badge-toast-icon">${createUserBadgeElement(badgeInfo, true).outerHTML}</div>
    <div class="kt-badge-toast-body">
      <div class="kt-badge-toast-title">${badgeInfo.label}</div>
      <div class="kt-badge-toast-desc">${badgeInfo.reason}</div>
    </div>
  `;

  container.prepend(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("kt-toast-visible");
    });
  });

  setTimeout(() => {
    toast.classList.remove("kt-toast-visible");
    toast.classList.add("kt-toast-leaving");
    setTimeout(() => {
      toast.remove();
      if (container && container.children.length === 0) {
        container.remove();
      }
    }, 360);
  }, 8000);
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
        showBadgeToast(badgeInfo);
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
    if (el.closest("#kt-dock") || el.closest("#kt-clock") || el.closest("#kt-update-backdrop") || el.closest("#kt-badge-toast-container")) return;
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
