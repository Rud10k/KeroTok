/* KeroTok 3.8.0 - profile switcher (hold "Profile") + auto delete search history */
(() => {
  "use strict";

  const MAX_PROFILES = 3;
  const HOLD_MS = 550;
  const MOVE_LIMIT = 10;

  const PROFILE_LINK_SEL =
    'a[data-e2e="nav-profile"], [data-e2e="nav-side-bar"] a[href^="/@"], div[class*="SideNav" i] a[href^="/@"]';

  let state = { max: MAX_PROFILES, activeId: null, slots: [] };
  let autoDelete = false;
  let popup = null;
  let holdTimer = null;
  let holdStart = null;
  let suppressClickUntil = 0;

  const send = (msg) =>
    new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(msg, (res) => {
          if (chrome.runtime.lastError) resolve({ ok: false, error: chrome.runtime.lastError.message });
          else resolve(res || { ok: false, error: "No answer" });
        });
      } catch (e) {
        resolve({ ok: false, error: String(e) });
      }
    });

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* ---------------------------------------------------------------
     1. Know who is logged in (so the saved list stays up to date)
  ---------------------------------------------------------------- */
  let lastSyncedHandle = "";
  let lastSyncAt = 0;

  function currentHandle() {
    const a = document.querySelector('a[data-e2e="nav-profile"]') || document.querySelector(PROFILE_LINK_SEL);
    if (!a) return "";
    const m = (a.getAttribute("href") || "").match(/^\/@([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : "";
  }

  async function syncProfile(force) {
    const handle = currentHandle();
    if (!handle) return;
    const now = Date.now();
    if (!force && handle === lastSyncedHandle && now - lastSyncAt < 60000) return;
    lastSyncedHandle = handle;
    lastSyncAt = now;
    const res = await send({ type: "KT_PROFILE_SYNC", handle });
    if (res.ok) state = res.state;
  }

  /* ---------------------------------------------------------------
     2. Hold "Profile" -> small profile popup
  ---------------------------------------------------------------- */
  function closePopup() {
    if (popup) {
      popup.remove();
      popup = null;
    }
    document.removeEventListener("pointerdown", onOutside, true);
    document.removeEventListener("keydown", onEsc, true);
  }

  function onOutside(e) {
    if (popup && !popup.contains(e.target)) closePopup();
  }
  function onEsc(e) {
    if (e.key === "Escape") closePopup();
  }

  async function runAction(msg, note) {
    note.textContent = "Working...";
    const res = await send(msg);
    if (!res.ok) {
      note.textContent = res.error || "Something went wrong.";
      return false;
    }
    state = res.state;
    return true;
  }

  function renderPopup(anchor) {
    if (!popup) return;
    popup.textContent = "";

    const close = el("button", "kt-pf-close", "\u00d7");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.addEventListener("click", closePopup);
    popup.appendChild(close);

    const note = el("div", "kt-pf-note", "");

    if (!state.slots.length) {
      popup.appendChild(el("div", "kt-pf-empty", "No saved profiles yet. Log in to TikTok and this account is remembered here."));
    }

    state.slots.forEach((slot) => {
      const row = el("div", "kt-pf-row");
      const isActive = slot.id === state.activeId;
      const name = el("button", "kt-pf-name");
      name.type = "button";
      name.textContent = "@" + slot.handle + (isActive ? " (right now)" : "");
      name.title = isActive ? "Open a new window with this profile" : "Switch to this profile in a new window";
      name.addEventListener("click", async () => {
        if (await runAction({ type: "KT_PROFILE_SWITCH", id: slot.id }, note)) closePopup();
      });
      const forget = el("button", "kt-pf-forget", "forget");
      forget.type = "button";
      forget.title = "Delete the saved login of this profile";
      forget.addEventListener("click", async () => {
        if (await runAction({ type: "KT_PROFILE_FORGET", id: slot.id }, note)) renderPopup(anchor);
      });
      row.appendChild(name);
      row.appendChild(forget);
      popup.appendChild(row);

      const key = slot.handle.toLowerCase();
      const phrase = el("input", "kt-pf-phrase");
      phrase.type = "text";
      phrase.maxLength = 100;
      phrase.placeholder = "Custom phrase for this profile";
      chrome.storage.local.get({ profilePhrases: {} }, (o) => { phrase.value = o.profilePhrases[key] || ""; });
      phrase.addEventListener("input", () => {
        chrome.storage.local.get({ profilePhrases: {} }, (o) => {
          chrome.storage.local.set({ profilePhrases: { ...o.profilePhrases, [key]: phrase.value } });
        });
      });
      popup.appendChild(phrase);
    });

    const foot = el("div", "kt-pf-foot");
    const full = state.slots.length >= MAX_PROFILES;
    const add = el("button", "kt-pf-add", "add one more");
    add.type = "button";
    add.disabled = full;
    add.title = full ? "Maximum " + MAX_PROFILES + " profiles" : "Opens a new window so you can log in to another account";
    add.addEventListener("click", async () => {
      if (await runAction({ type: "KT_PROFILE_ADD" }, note)) closePopup();
    });
    foot.appendChild(add);
    foot.appendChild(el("span", "kt-pf-count", state.slots.length + "/" + MAX_PROFILES));
    popup.appendChild(foot);
    popup.appendChild(note);
  }

  function placePopup(anchor) {
    const r = anchor.getBoundingClientRect();
    const w = popup.offsetWidth || 260;
    const h = popup.offsetHeight || 140;
    let left = r.left + Math.min(r.width * 0.55, 120);
    let top = r.top - 8;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    top = Math.max(8, Math.min(top, window.innerHeight - h - 8));
    popup.style.left = left + "px";
    popup.style.top = top + "px";
  }

  async function openPopup(anchor) {
    closePopup();
    popup = el("div", "kt-pf-popup");
    popup.id = "kt-profile-popup";
    ["keydown", "keyup", "keypress"].forEach((t) => popup.addEventListener(t, (e) => e.stopPropagation()));
    document.body.appendChild(popup);

    const res = await send({ type: "KT_PROFILES_GET" });
    if (res.ok) state = res.state;
    renderPopup(anchor);
    placePopup(anchor);

    setTimeout(() => {
      document.addEventListener("pointerdown", onOutside, true);
      document.addEventListener("keydown", onEsc, true);
    }, 0);
  }

  function cancelHold() {
    clearTimeout(holdTimer);
    holdTimer = null;
    holdStart = null;
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const link = e.target && e.target.closest ? e.target.closest(PROFILE_LINK_SEL) : null;
      if (!link) return;
      holdStart = { x: e.clientX, y: e.clientY };
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        holdTimer = null;
        suppressClickUntil = Date.now() + 800; /* do not open the profile page after a long hold */
        openPopup(link);
      }, HOLD_MS);
    },
    true
  );

  document.addEventListener(
    "pointermove",
    (e) => {
      if (!holdStart) return;
      if (Math.abs(e.clientX - holdStart.x) > MOVE_LIMIT || Math.abs(e.clientY - holdStart.y) > MOVE_LIMIT) cancelHold();
    },
    true
  );
  ["pointerup", "pointercancel", "dragstart"].forEach((t) => document.addEventListener(t, cancelHold, true));

  document.addEventListener(
    "click",
    (e) => {
      if (Date.now() < suppressClickUntil && e.target.closest && e.target.closest(PROFILE_LINK_SEL)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );

  document.addEventListener(
    "contextmenu",
    (e) => {
      if (holdTimer || Date.now() < suppressClickUntil) {
        if (e.target.closest && e.target.closest(PROFILE_LINK_SEL)) e.preventDefault();
      }
    },
    true
  );

  /* ---------------------------------------------------------------
     3. Auto delete search history (switch inside TikTok's search panel)
  ---------------------------------------------------------------- */
  const RECENT_RE = /^(recent searches?|recent|pastarosios paie\u0161kos|\u043d\u0435\u0434\u0430\u0432\u043d\u0438\u0435[^\n]{0,20}|b\u00fasquedas recientes|recherches r\u00e9centes|letzte suchanfragen|ricerche recenti|pesquisas recentes)$/i;
  const HISTORY_ITEM_SEL =
    '[data-e2e="search-history-item"], li[data-e2e*="history" i], div[data-e2e*="search-history-item" i]';

  function findHeading() {
    const direct = document.querySelector('[data-e2e="search-history-title"], [data-e2e="search-history-header"]');
    if (direct) return direct;
    const leaves = document.querySelectorAll("div, span, p, h2, h3, h4");
    for (let i = 0; i < leaves.length && i < 3000; i++) {
      const n = leaves[i];
      if (n.childElementCount > 0 || n.closest("#kt-dock, #kt-profile-popup")) continue;
      const t = (n.textContent || "").trim();
      if (t.length > 2 && t.length < 40 && RECENT_RE.test(t)) return n;
    }
    return null;
  }

  const PILL_ID = "kt-autodel-pill";
  const CLEAR_ALL_RE = /^(clear all|clear|i\u0161valyti(\s+vis\u0105)?|\u043e\u0447\u0438\u0441\u0442\u0438\u0442\u044c(\s+\u0432\u0441[\u0435\u0451])?|borrar todo|tout effacer|alle l\u00f6schen)$/i;

  /* next sibling that is not our own pill */
  function nextRealSibling(node) {
    let n = node && node.nextElementSibling;
    while (n && n.id === PILL_ID) n = n.nextElementSibling;
    return n;
  }

  function historyItems(heading) {
    let items = Array.from(document.querySelectorAll(HISTORY_ITEM_SEL));
    if (items.length || !heading) return items;
    /* fallback: the rows right below the heading (walk up a few levels, skipping our pill) */
    let box = heading;
    for (let up = 0; up < 4 && box && !items.length; up++) {
      const next = nextRealSibling(box);
      if (next && next.children.length) {
        const kids = Array.from(next.children).filter((c) => c.id !== PILL_ID && (c.textContent || "").trim().length > 0);
        if (kids.length) {
          /* a wrapper holding all rows, or the rows themselves */
          items = kids.length === 1 && kids[0].children.length > 1 ? Array.from(kids[0].children) : kids;
        }
      } else if (next && (next.textContent || "").trim()) {
        items = [next];
      }
      box = box.parentElement;
    }
    return items.filter((n) => !n.closest("#kt-dock, #kt-profile-popup"));
  }

  function fireClick(node) {
    const target = node.closest("button, [role=\"button\"], a") || node;
    const opts = { bubbles: true, cancelable: true, view: window };
    ["pointerover", "mouseover", "pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach((t) => {
      const Ctor = t.startsWith("pointer") && window.PointerEvent ? PointerEvent : MouseEvent;
      target.dispatchEvent(new Ctor(t, opts));
    });
  }

  function hover(node) {
    const opts = { bubbles: true, cancelable: true, view: window };
    ["pointerover", "pointerenter", "mouseover", "mouseenter", "mousemove"].forEach((t) => node.dispatchEvent(new MouseEvent(t, opts)));
  }

  function deleteButtonOf(item) {
    hover(item); /* the X often only exists / shows while hovering the row */
    const explicit = item.querySelector(
      '[data-e2e*="delete" i], [data-e2e*="remove" i], [data-e2e*="close" i], [data-e2e*="clear" i], [aria-label*="delete" i], [aria-label*="remove" i], [aria-label*="clear" i], [aria-label*="i\u0161trinti" i], [aria-label*="pa\u0161alinti" i]'
    );
    if (explicit) return explicit;
    const ir = item.getBoundingClientRect();
    /* the little X is the right-most small icon of the row (works even when it is only faded out) */
    let best = null;
    let bestRight = -Infinity;
    item.querySelectorAll("svg, button, [role=\"button\"], i").forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.width > 48 || r.height > 48) return;
      const right = r.right || 0;
      if (ir.width && r.width && r.left + r.width / 2 < ir.left + ir.width * 0.7) return;
      if (right >= bestRight) {
        best = n;
        bestRight = right;
      }
    });
    if (best) return best;
    /* last resort: the last element inside the row that has no text */
    const leaves = Array.from(item.querySelectorAll("*")).filter((n) => !n.childElementCount && !(n.textContent || "").trim());
    return leaves.length ? leaves[leaves.length - 1] : null;
  }

  function findClearAll() {
    const nodes = document.querySelectorAll("button, [role=\"button\"], span, div, p");
    for (let i = 0; i < nodes.length && i < 3000; i++) {
      const n = nodes[i];
      if (n.childElementCount > 0 || n.closest("#kt-dock, #kt-profile-popup")) continue;
      const t = (n.textContent || "").trim();
      if (t.length < 25 && CLEAR_ALL_RE.test(t)) return n;
    }
    return null;
  }

  function wipeLocalHistory() {
    const re = /(search.*(history|record|recent))|((history|recent).*search)/i;
    [window.localStorage, window.sessionStorage].forEach((store) => {
      try {
        Object.keys(store).forEach((k) => {
          if (re.test(k)) store.removeItem(k);
        });
      } catch (_) {}
    });
  }

  let wiping = false;
  async function wipeHistory(heading) {
    if (wiping) return;
    wiping = true;
    try {
      wipeLocalHistory();
      const clearAll = findClearAll();
      if (clearAll) {
        fireClick(clearAll);
        await new Promise((r) => setTimeout(r, 300));
        /* some layouts ask "are you sure?" - press the matching button */
        const confirm = Array.from(document.querySelectorAll("[role=\"dialog\"] button, [class*=\"Modal\" i] button"))
          .reverse()
          .find((b) => CLEAR_ALL_RE.test((b.textContent || "").trim()) || /^(yes|taip|\u0434\u0430|ok)$/i.test((b.textContent || "").trim()));
        if (confirm) fireClick(confirm);
        await new Promise((r) => setTimeout(r, 300));
      }
      for (let guard = 0; guard < 40; guard++) {
        const item = historyItems(heading)[0];
        if (!item) break;
        const btn = deleteButtonOf(item);
        if (!btn) break;
        fireClick(btn);
        await new Promise((r) => setTimeout(r, 220));
        if (document.contains(item) && historyItems(heading)[0] === item) break; /* did not work, stop */
      }
    } finally {
      wiping = false;
    }
  }

  function syncPill(pill) {
    pill.classList.toggle("kt-on", autoDelete);
    pill.setAttribute("aria-checked", autoDelete ? "true" : "false");
  }

  function ensurePill(heading) {
    if (!heading || !heading.parentElement) return;
    const existing = document.getElementById(PILL_ID);
    if (existing && document.contains(existing)) {
      syncPill(existing);
      return;
    }
    const pill = el("button", "kt-autodel-pill");
    pill.id = PILL_ID;
    pill.type = "button";
    pill.setAttribute("role", "switch");
    pill.appendChild(el("span", "kt-autodel-text", "auto delete history"));
    pill.appendChild(el("span", "kt-autodel-dot"));
    pill.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      autoDelete = !autoDelete;
      syncPill(pill);
      chrome.storage.local.set({ autoDeleteHistory: autoDelete });
      if (autoDelete) wipeHistory(findHeading());
    });
    ["keydown", "keyup", "keypress"].forEach((t) => pill.addEventListener(t, (e) => e.stopPropagation()));
    syncPill(pill);
    heading.insertAdjacentElement("afterend", pill);
  }

  function tickHistory() {
    const heading = findHeading();
    if (!heading) return;
    ensurePill(heading);
    if (autoDelete && historyItems(heading).length) wipeHistory(heading);
  }

  /* ---------------------------------------------------------------
     Boot
  ---------------------------------------------------------------- */
  let tickTimer = null;
  function schedule() {
    clearTimeout(tickTimer);
    tickTimer = setTimeout(() => {
      syncProfile(false);
      tickHistory();
    }, 400);
  }

  chrome.storage.local.get({ autoDeleteHistory: false }, (items) => {
    autoDelete = Boolean(items.autoDeleteHistory);
    if (autoDelete) wipeLocalHistory();
    schedule();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.autoDeleteHistory) return;
    autoDelete = Boolean(changes.autoDeleteHistory.newValue);
    const pill = document.getElementById(PILL_ID);
    if (pill) syncPill(pill);
    if (autoDelete) schedule();
  });

  const start = () => {
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    setTimeout(() => syncProfile(true), 2000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") syncProfile(true);
    });
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();
