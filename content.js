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
  hideAds: false,
  hideLive: false,
  hideVideos: false,
  hidePhotos: false,
  autoDeleteHistory: false,
  studioDark: false,
  customBgEnabled: false,
  customBgUrl: "",
  customBgVideo: "",
  plugins: [],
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
  dismissedNoticeKey: "",
  customFontData: "",
  customFontName: "",
  fallingEnabled: false,
  fallingType: "snow",
  profilePhrases: {}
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

function ktLooksLikeAd(card) {
  if (card.querySelector(
    '[data-e2e*="ad-tag" i], [data-e2e*="ad-badge" i], [data-e2e*="sponsored" i], [data-e2e*="advertis" i], ' +
    '[class*="AdTag" i], [class*="AdBadge" i], [class*="SponsoredTag" i], [class*="AdLabel" i], ' +
    'a[href*="ads.tiktok.com"], a[href*="business-api.tiktok.com"], a[href*="/ad/"]'
  )) return true;
  const labels = card.querySelectorAll("span, div, p, a");
  for (let i = 0; i < labels.length && i < 400; i++) {
    const el = labels[i];
    if (el.childElementCount > 0) continue;
    const t = (el.textContent || "").trim().toLowerCase();
    if (t === "sponsored" || t === "ad" || t === "promoted" || t === "promotional content" || t === "paid partnership" ||
        t === "reklama" || t === "remiama" || t === "remiamas") return true;
  }
  return false;
}

function classifyFeedItems() {
  const candidates = document.querySelectorAll(
    'article, [data-e2e="recommend-list-item-container"], [data-e2e="user-post-item"], div[class*="DivItemContainer"], div[class*="DivVideoFeedItem"], div[class*="DivFeedItem"]'
  );

  candidates.forEach((card) => {
    if (card.closest("#kt-dock") || card.closest("#kt-update-backdrop")) return;
    card.classList.remove("kt-is-live", "kt-is-video", "kt-is-photo", "kt-is-ad");


    if (ktLooksLikeAd(card)) {
      card.classList.add("kt-is-ad");
    }

    const hasLiveBadge = Boolean(
      card.querySelector('[data-e2e="live-badge"], a[href*="/live"], span[class*="Live" i], div[class*="LiveBadge" i]')
    );
    const hasPhotoBadge = Boolean(
      card.querySelector('[data-e2e="photo-mode-badge"], div[class*="PhotoMode" i], span[class*="Photo" i]')
    );
    const hasVideo = Boolean(card.querySelector("video:not(#kt-bg-video)"));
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

/* ===== TikTok Studio dark theme ===== */
function ktIsStudio() {
  return /^\/tiktokstudio(\/|$)/.test(location.pathname) || /studio/i.test(location.hostname);
}

function applyStudioTheme() {
  const root = document.documentElement;
  const studio = ktIsStudio();
  root.classList.toggle("kt-studio", studio);
  root.classList.toggle("kt-studio-dark", studio && Boolean(settings.studioDark));
  ktSyncStudioToggle();
}

function ktSyncStudioToggle() {
  const existing = document.getElementById("kt-studio-toggle");
  if (!ktIsStudio() || !document.body) {
    if (existing) existing.remove();
    return;
  }
  const dark = Boolean(settings.studioDark);
  if (existing) {
    existing.classList.toggle("kt-on", dark);
    existing.setAttribute("aria-checked", dark ? "true" : "false");
    return;
  }
  const moon = '<svg class="kt-st-moon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M21 14.5A8.5 8.5 0 0 1 9.5 3a.6.6 0 0 0-.8-.7A10 10 0 1 0 21.7 15.3a.6.6 0 0 0-.7-.8z"/></svg>';
  const sun = '<svg class="kt-st-sun" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>';
  const sw = document.createElement("button");
  sw.id = "kt-studio-toggle";
  sw.type = "button";
  sw.setAttribute("role", "switch");
  sw.setAttribute("aria-label", "Dark theme");
  sw.title = "Dark theme";
  sw.innerHTML = moon + sun + '<span class="kt-st-knob"></span>';
  sw.classList.toggle("kt-on", dark);
  sw.setAttribute("aria-checked", dark ? "true" : "false");
  sw.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    ktSave({ studioDark: !settings.studioDark });
  });
  document.body.appendChild(sw);
}

function applyCustomBackground() {
  const root = document.documentElement;
  const video = settings.customBgEnabled ? settings.customBgVideo : "";
  let bgVideo = document.getElementById("kt-bg-video");
  if (video) {
    if (!bgVideo) {
      bgVideo = document.createElement("video");
      bgVideo.id = "kt-bg-video";
      bgVideo.muted = bgVideo.loop = bgVideo.autoplay = bgVideo.playsInline = true;
      root.appendChild(bgVideo);
    }
    if (bgVideo.ktSource !== video) {
      bgVideo.ktSource = video;
      const bytes = Uint8Array.from(atob(video.slice(video.indexOf(",") + 1)), (c) => c.charCodeAt(0));
      URL.revokeObjectURL(bgVideo.src);
      bgVideo.src = URL.createObjectURL(new Blob([bytes], { type: video.slice(5, video.indexOf(";")) }));
      bgVideo.play().catch(() => {});
    }
  } else if (bgVideo) bgVideo.remove();
  const hasImage = Boolean(!video && settings.customBgEnabled && settings.customBgUrl && settings.customBgUrl.trim());
  const hasBg = Boolean(video) || hasImage;
  root.classList.toggle("kt-custom-bg", hasBg);
  if (hasImage) {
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
      lastPlayingVideosBeforeHide = Array.from(document.querySelectorAll("video:not(#kt-bg-video)")).filter(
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

    document.querySelectorAll("video:not(#kt-bg-video)").forEach((vid) => {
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
  root.classList.toggle("kt-hide-ads", Boolean(settings.hideAds));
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

  applyStudioTheme();
  applyCustomBackground();
  ktApplyPlugins();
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
  ktApplyExtras();
}

function applyPlaybackSpeed() {
  const rate = parseFloat(settings.playbackSpeed) || 1;
  document.querySelectorAll("video:not(#kt-bg-video)").forEach((vid) => {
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
  });
}

function isTikTokRedColor(val) {
  if (!val) return false;
  const v = val.toLowerCase().replace(/\s+/g, "");
  const m = v.match(/^rgba?\((\d+),(\d+),(\d+)/);
  if (m) {
    /* the whole TikTok red family: #fe2c55, #ff3b5c, #ea284e, #fa2d56 ... */
    const r = +m[1], g = +m[2], b = +m[3];
    return r >= 225 && g >= 25 && g <= 90 && b >= 55 && b <= 125 && r - g > 140;
  }
  return v.includes("#fe2c55") || v.includes("#ff2c55") || v.includes("#ff3b5c") || v.includes("#ea284e");
}

let ktAccentTimer = null;
function ktScheduleAccent() {
  if (ktAccentTimer) return;
  ktAccentTimer = setTimeout(() => {
    ktAccentTimer = null;
    applyAccentToButtons();
  }, 250);
}

function ktClearAccentTargets() {
  document.querySelectorAll(".kt-accent-bg-target, .kt-accent-text-target").forEach((el) => {
    el.classList.remove("kt-accent-bg-target", "kt-accent-text-target");
    el.style.removeProperty("background-color");
    el.style.removeProperty("border-color");
    el.style.removeProperty("color");
    el.style.removeProperty("fill");
    el.style.removeProperty("stroke");
  });
  document.querySelectorAll(".kt-nav-active").forEach((el) => el.classList.remove("kt-nav-active"));
}

/* the sidebar link of the page the person is on right now (Home, Profile, Friends...) */
function ktFindActiveNavLink(nav) {
  const links = Array.from(nav.querySelectorAll("a[href]"));
  const aria = links.find((a) => a.getAttribute("aria-current") === "page");
  if (aria) return aria;
  const path = location.pathname.replace(/\/+$/, "") || "/";
  let best = null;
  let bestLen = -1;
  links.forEach((a) => {
    let p;
    try { p = new URL(a.getAttribute("href"), location.origin).pathname.replace(/\/+$/, "") || "/"; } catch (_) { return; }
    const isHome = p === "/" || p === "/foryou";
    const hit = isHome ? (path === "/" || path === "/foryou") : (path === p || path.startsWith(p + "/"));
    if (hit && p.length > bestLen) { best = a; bestLen = p.length; }
  });
  return best;
}

function applyAccentToButtons(activeAccent) {
  const color = activeAccent || getEffectiveAccent(settings);
  const enabled = settings.accentEnabled !== undefined ? Boolean(settings.accentEnabled) : true;

  /* always start clean so the color follows the page instead of sticking to old items */
  ktClearAccentTargets();
  if (!enabled) return;

  /* 1) the page you are on in the sidebar */
  const navRoots = document.querySelectorAll(
    '[data-e2e="nav-side-bar"], div[class*="DivSideNavContainer"], div[class*="SideNav" i], aside, nav'
  );
  navRoots.forEach((nav) => {
    const activeLink = ktFindActiveNavLink(nav);
    if (!activeLink) return;
    activeLink.classList.add("kt-nav-active", "kt-accent-text-target");
    activeLink.style.setProperty("color", color, "important");
    activeLink.querySelectorAll("span, p, div, svg, path, circle, rect, use").forEach((child) => {
      child.classList.add("kt-accent-text-target");
      child.style.setProperty("color", color, "important");
      if (child instanceof SVGElement) {
        child.style.setProperty("fill", color, "important");
        if (isTikTokRedColor(window.getComputedStyle(child).stroke)) child.style.setProperty("stroke", color, "important");
      }
    });
  });

  /* 2) anything else TikTok paints red: text, backgrounds, borders and SVG icons (fill / stroke) */
  const skip = "#kt-dock, #kt-update-backdrop, #kt-profile-popup, #kt-autodel-pill, .kt-vd-ui, video, canvas, img";
  const all = document.body ? document.body.getElementsByTagName("*") : [];
  const limit = Math.min(all.length, 14000);
  for (let i = 0; i < limit; i++) {
    const el = all[i];
    const tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "VIDEO" || tag === "IMG" || tag === "CANVAS") continue;
    if (el.closest(skip)) continue;
    const cs = window.getComputedStyle(el);
    const bgRed = isTikTokRedColor(cs.backgroundColor);
    const txtRed = isTikTokRedColor(cs.color);
    const isSvg = el instanceof SVGElement;
    const fillRed = isSvg && isTikTokRedColor(cs.fill);
    const strokeRed = isSvg && isTikTokRedColor(cs.stroke);
    const borderRed = isTikTokRedColor(cs.borderTopColor) && parseFloat(cs.borderTopWidth) > 0;
    if (!(bgRed || txtRed || fillRed || strokeRed || borderRed)) continue;
    if (isTimelineOrVolume(el)) continue;
    if (bgRed) {
      el.classList.add("kt-accent-bg-target");
      el.style.setProperty("background-color", color, "important");
    }
    if (bgRed || borderRed) el.style.setProperty("border-color", color, "important");
    if (txtRed) {
      el.classList.add("kt-accent-text-target");
      el.style.setProperty("color", color, "important");
    }
    if (fillRed) {
      el.classList.add("kt-accent-text-target");
      el.style.setProperty("fill", color, "important");
    }
    if (strokeRed) {
      el.classList.add("kt-accent-text-target");
      el.style.setProperty("stroke", color, "important");
    }
  }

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
  const videos = Array.from(document.querySelectorAll("video:not(#kt-bg-video)"));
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
      const why = resp && resp.error ? ` (${String(resp.error).slice(0, 80)})` : "";
      showQuickStatusToast("Download failed", "Open the video directly and try again." + why);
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
    const why = resp && resp.error ? ` (${String(resp.error).slice(0, 80)})` : "";
    showQuickStatusToast("Audio unavailable", "Could not extract MP3 for this post." + why);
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

const KT_TAB_ICONS = { playback: 1, view: 2, hide: 3, privacy: 4, effects: 5, look: 6, extras: 7, backup: 8, tab: 9, edit: 10, plugins: "plugin" };

function ktGroup(id, title, children) {
  const head = ktEl("button", { class: "kt-group-head", type: "button", "aria-expanded": "false" }, [
    ktEl("span", { class: "kt-group-title" }, [
      ktEl("img", { class: "kt-tab-icon", alt: "", src: chrome.runtime.getURL(`icons/${KT_TAB_ICONS[id]}.png`) }),
      ktEl("span", { text: title })
    ]),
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

  /* hide content */
  const gHide = ktGroup("hide", "Hide content", [
    ktToggleRow("hideAds", "Hide ads"),
    ktToggleRow("hidePhotos", "Hide photos"),
    ktToggleRow("hideLive", "Hide live streams"),
    ktToggleRow("hideVideos", "Hide videos")
  ]);

  /* privacy */
  const gPrivacy = ktGroup("privacy", "Privacy", [
    ktToggleRow("autoDeleteHistory", "Auto delete search history"),
    ktHint("Also available as a switch inside TikTok's search panel.")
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
    ktSave({ customBgUrl: val, customBgVideo: "", customBgEnabled: Boolean(val) })
  );
  const [bgUpload, bgFile] = ktUploadButton("Upload image", 1920, "image/jpeg", (url) =>
    ktSave({ customBgUrl: url, customBgVideo: "", customBgEnabled: true })
  );
  const bgClear = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Clear" });
  bgClear.addEventListener("click", () => ktSave({ customBgUrl: "", customBgVideo: "", customBgEnabled: false }));

  const bgVideoUp = ktFileButton("Upload video", "video/mp4,video/webm", (file) => {
    if (file.size > 25000000) return showQuickStatusToast("Video too big", "Maximum is 25 MB.");
    const reader = new FileReader();
    reader.onload = () => ktSave({ customBgVideo: reader.result, customBgUrl: "", customBgEnabled: true });
    reader.readAsDataURL(file);
  });

  const gLook = ktGroup("look", "Appearance", [
    accentRow,
    ktToggleRow("studioDark", "Dark theme (TikTok Studio)"),
    ktToggleRow("customBgEnabled", "Custom feed background"),
    bgInput,
    ktEl("div", { class: "kt-btn-row" }, [bgUpload, bgFile, bgClear]),
    bgVideoUp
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

  const body = ktEl("div", { class: "kt-body" }, [actions, gPlayback, gView, gHide, gPrivacy, gFx, gLook, ...ktExtraGroups(), ktPluginGroup(), gTab, gEdit]);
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
  const videoEl = (card && card.querySelector("video:not(#kt-bg-video)")) || pickActiveVideoElement();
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
    return d.toLocaleString([], { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  } catch (_) {
    return d.toLocaleString([], { hourCycle: "h23" });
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
      if (isOverlay(r) || n.querySelector("video:not(#kt-bg-video)")) break;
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
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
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
  applyStudioTheme();
}, 1000);

/* User Badges + Native TikTok-integrated Top Toast (5s auto-hide + X button) */
const KT_USER_BADGES = {
  "girliijhsoi": {
    type: "beta",
    tag: "Beta",
    label: "Beta tester",
    reason: "the first beta tester"
  },
  "fakeyyo_o": {
    type: "beta",
    tag: "Beta",
    label: "Beta tester",
    reason: "a beta tester"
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
      applyStudioTheme();
      applyRemovedElements();
      classifyFeedItems();
      registerDraggableButtons();
      ktScheduleAccent();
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
