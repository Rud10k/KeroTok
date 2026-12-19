/* KeroTok 3.8.0 - hold "Video" on YOUR profile: delete all videos or choose which ones.
   TikTok's website has no bulk delete, so KeroTok opens each video of yours and uses
   TikTok's own "..." > Delete > confirm buttons, one after the other. */
(() => {
  "use strict";

  const QKEY = "ktDeleteQueue";
  const HOLD_MS = 550;
  const ITEM_SEL = '[data-e2e="user-post-item"], div[class*="DivItemContainerV2" i]';
  const TAB_RE = /^(videos?|vaizdo \u012fra\u0161ai|\u0432\u0438\u0434\u0435\u043e|v\u00eddeos|vid\u00e9os)$/i;
  const DELETE_RE = /^(delete|i\u0161trinti|\u0443\u0434\u0430\u043b\u0438\u0442\u044c|eliminar|supprimer|l\u00f6schen|elimina|excluir)$/i;

  let popup = null;
  let holdTimer = null;
  let holdStart = null;
  let suppressUntil = 0;
  let selecting = false;
  const picked = new Set();

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  const store = {
    get: () => new Promise((res) => chrome.storage.local.get(QKEY, (o) => res(o[QKEY] || null))),
    set: (v) => new Promise((res) => chrome.storage.local.set({ [QKEY]: v }, res)),
    clear: () => new Promise((res) => chrome.storage.local.remove(QKEY, res))
  };

  /* ---------- helpers ---------- */
  function idOf(urlOrPath) {
    const m = String(urlOrPath || "").match(/\/(video|photo)\/(\d+)/);
    return m ? m[2] : "";
  }

  function myHandle() {
    const a = document.querySelector('a[data-e2e="nav-profile"]');
    const m = a && (a.getAttribute("href") || "").match(/^\/@([^/?#]+)/);
    return m ? decodeURIComponent(m[1]).toLowerCase() : "";
  }

  function onOwnProfile() {
    const m = location.pathname.match(/^\/@([^/?#]+)\/?$/);
    return Boolean(m) && decodeURIComponent(m[1]).toLowerCase() === myHandle();
  }

  function visible(n) {
    const r = n.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function gridItems() {
    return Array.from(document.querySelectorAll(ITEM_SEL)).filter((it) => it.querySelector('a[href*="/video/"], a[href*="/photo/"]'));
  }

  function itemUrl(item) {
    const a = item.querySelector('a[href*="/video/"], a[href*="/photo/"]');
    return a ? new URL(a.getAttribute("href"), location.origin).href.split("?")[0] : "";
  }

  function findTab(target) {
    let n = target;
    for (let i = 0; i < 5 && n && n.nodeType === 1; i++, n = n.parentElement) {
      const e2e = (n.getAttribute("data-e2e") || "").toLowerCase();
      if (e2e === "videos-tab" || e2e === "user-tab-videos") return n;
      const t = (n.textContent || "").trim();
      if (t.length < 24 && TAB_RE.test(t) && (n.getAttribute("role") === "tab" || n.tagName === "P" || n.tagName === "SPAN" || n.tagName === "DIV" || n.tagName === "A")) return n;
    }
    return null;
  }

  /* ---------- popup (hold "Video") ---------- */
  function closePopup() {
    if (popup) popup.remove();
    popup = null;
    document.removeEventListener("pointerdown", outside, true);
  }
  function outside(e) {
    if (popup && !popup.contains(e.target)) closePopup();
  }

  async function loadEverything(note) {
    let last = -1;
    let same = 0;
    for (let i = 0; i < 60 && same < 3; i++) {
      const n = gridItems().length;
      note.textContent = "Loading your videos... " + n;
      same = n === last ? same + 1 : 0;
      last = n;
      window.scrollTo(0, document.documentElement.scrollHeight);
      await sleep(900);
    }
    window.scrollTo(0, 0);
    return gridItems().map(itemUrl).filter(Boolean);
  }

  function confirmStep(urls) {
    popup.textContent = "";
    popup.appendChild(el("div", "kt-vd-title", "Delete " + urls.length + " video" + (urls.length === 1 ? "" : "s") + " for good?"));
    popup.appendChild(el("div", "kt-vd-note", "This cannot be undone. KeroTok will open them one by one and press TikTok's own delete buttons. You can stop any time."));
    const row = el("div", "kt-vd-foot");
    const yes = el("button", "kt-vd-danger", "yes, delete " + urls.length);
    yes.type = "button";
    const no = el("button", "kt-vd-ghost", "cancel");
    no.type = "button";
    no.addEventListener("click", closePopup);
    yes.addEventListener("click", () => {
      closePopup();
      startQueue(urls);
    });
    row.appendChild(yes);
    row.appendChild(no);
    popup.appendChild(row);
  }

  function openPopup(tab) {
    closePopup();
    popup = el("div", "kt-vd-ui kt-vd-popup");
    ["keydown", "keyup", "keypress"].forEach((t) => popup.addEventListener(t, (e) => e.stopPropagation()));
    popup.appendChild(el("div", "kt-vd-title", "delete all videos?"));
    const note = el("div", "kt-vd-note", "");
    const row = el("div", "kt-vd-foot");
    const all = el("button", "kt-vd-danger", "delete all videos");
    all.type = "button";
    all.addEventListener("click", async () => {
      all.disabled = true;
      const urls = await loadEverything(note);
      if (!urls.length) {
        note.textContent = "No videos found on this page.";
        all.disabled = false;
        return;
      }
      confirmStep(urls);
    });
    const choose = el("button", "kt-vd-ghost", "choose videos");
    choose.type = "button";
    choose.addEventListener("click", () => {
      closePopup();
      startSelecting();
    });
    row.appendChild(all);
    row.appendChild(choose);
    popup.appendChild(row);
    popup.appendChild(note);
    document.body.appendChild(popup);

    const r = tab.getBoundingClientRect();
    const w = popup.offsetWidth || 300;
    popup.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px";
    popup.style.top = Math.min(r.bottom + 8, window.innerHeight - 180) + "px";
    setTimeout(() => document.addEventListener("pointerdown", outside, true), 0);
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      if ((e.button !== undefined && e.button !== 0) || !onOwnProfile()) return;
      const tab = findTab(e.target);
      if (!tab) return;
      holdStart = { x: e.clientX, y: e.clientY };
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        holdTimer = null;
        suppressUntil = Date.now() + 800;
        openPopup(tab);
      }, HOLD_MS);
    },
    true
  );
  document.addEventListener(
    "pointermove",
    (e) => {
      if (holdStart && (Math.abs(e.clientX - holdStart.x) > 10 || Math.abs(e.clientY - holdStart.y) > 10)) {
        clearTimeout(holdTimer);
        holdStart = null;
      }
    },
    true
  );
  ["pointerup", "pointercancel"].forEach((t) =>
    document.addEventListener(t, () => {
      clearTimeout(holdTimer);
      holdStart = null;
    }, true)
  );
  document.addEventListener(
    "click",
    (e) => {
      if (Date.now() < suppressUntil && findTab(e.target)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );

  /* ---------- choose videos (tick boxes on the grid) ---------- */
  let bar = null;

  function paintBoxes() {
    if (!selecting) return;
    gridItems().forEach((item) => {
      const url = itemUrl(item);
      if (!url) return;
      let box = item.querySelector(":scope > .kt-vd-box");
      if (!box) {
        if (getComputedStyle(item).position === "static") item.style.position = "relative";
        box = el("div", "kt-vd-ui kt-vd-box");
        item.appendChild(box);
      }
      box.classList.toggle("kt-on", picked.has(url));
      item.classList.toggle("kt-vd-picked", picked.has(url));
    });
    if (bar) bar.querySelector(".kt-vd-count").textContent = picked.size + " selected";
  }

  function onGridClick(e) {
    if (!selecting) return;
    if (e.target.closest(".kt-vd-ui") && !e.target.closest(".kt-vd-box")) return;
    const item = e.target.closest(ITEM_SEL);
    if (!item) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const url = itemUrl(item);
    if (!url) return;
    if (picked.has(url)) picked.delete(url);
    else picked.add(url);
    paintBoxes();
  }

  function stopSelecting() {
    selecting = false;
    picked.clear();
    if (bar) bar.remove();
    bar = null;
    document.removeEventListener("click", onGridClick, true);
    document.querySelectorAll(".kt-vd-box").forEach((b) => b.remove());
    document.querySelectorAll(".kt-vd-picked").forEach((i) => i.classList.remove("kt-vd-picked"));
  }

  function startSelecting() {
    stopSelecting();
    selecting = true;
    picked.clear();
    bar = el("div", "kt-vd-ui kt-vd-bar");
    const count = el("span", "kt-vd-count", "0 selected");
    const allBtn = el("button", "kt-vd-ghost", "select all shown");
    allBtn.type = "button";
    allBtn.addEventListener("click", () => {
      gridItems().forEach((i) => itemUrl(i) && picked.add(itemUrl(i)));
      paintBoxes();
    });
    const del = el("button", "kt-vd-danger", "delete selected");
    del.type = "button";
    del.addEventListener("click", () => {
      if (!picked.size) return;
      const urls = Array.from(picked);
      stopSelecting();
      popup = el("div", "kt-vd-ui kt-vd-popup");
      popup.style.left = Math.max(8, window.innerWidth / 2 - 150) + "px";
      popup.style.top = "120px";
      document.body.appendChild(popup);
      confirmStep(urls);
    });
    const cancel = el("button", "kt-vd-ghost", "cancel");
    cancel.type = "button";
    cancel.addEventListener("click", stopSelecting);
    [count, allBtn, del, cancel].forEach((n) => bar.appendChild(n));
    document.body.appendChild(bar);
    document.addEventListener("click", onGridClick, true);
    paintBoxes();
  }

  /* ---------- the deleting robot (survives page changes through chrome.storage) ---------- */
  let status = null;
  function showStatus(text, stopBtn) {
    if (!status) {
      status = el("div", "kt-vd-ui kt-vd-status");
      document.body.appendChild(status);
    }
    status.textContent = "";
    status.appendChild(el("span", "", text));
    if (stopBtn) {
      const b = el("button", "kt-vd-ghost", "stop");
      b.type = "button";
      b.addEventListener("click", async () => {
        await store.clear();
        showStatus("Stopped.", false);
        setTimeout(hideStatus, 3000);
      });
      status.appendChild(b);
    }
  }
  function hideStatus() {
    if (status) status.remove();
    status = null;
  }

  async function startQueue(urls) {
    await store.set({ active: true, urls, total: urls.length, done: 0, started: Date.now() });
    showStatus("Starting...", true);
    location.href = urls[0];
  }

  function fire(node) {
    const t = node.closest("button, [role=\"button\"], a, li, [role=\"menuitem\"]") || node;
    const o = { bubbles: true, cancelable: true, view: window };
    ["pointerover", "mouseover", "pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach((n) => {
      const C = n.startsWith("pointer") && window.PointerEvent ? PointerEvent : MouseEvent;
      t.dispatchEvent(new C(n, o));
    });
  }

  async function waitFor(fn, ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      const v = fn();
      if (v) return v;
      await sleep(250);
    }
    return null;
  }

  function findMore() {
    const sel =
      '[data-e2e="more-menu-icon"], [data-e2e="browse-more"], [data-e2e="video-more"], [data-e2e*="more" i], button[aria-label*="more" i], [aria-label*="daugiau" i], [aria-label*="options" i]';
    return Array.from(document.querySelectorAll(sel)).find(
      (n) => visible(n) && !n.closest('[data-e2e*="comment" i], #kt-dock, .kt-vd-ui, [data-e2e="nav-side-bar"]')
    );
  }

  function deleteTexts(scopeSel) {
    return Array.from(document.querySelectorAll(scopeSel)).filter(
      (n) => !n.childElementCount && visible(n) && DELETE_RE.test((n.textContent || "").trim()) && !n.closest('[data-e2e*="comment" i], .kt-vd-ui')
    );
  }

  const MENU_SCOPE = '[role="menu"] *, [role="menuitem"], [class*="Menu" i] *, [class*="Popover" i] *, [class*="Dropdown" i] *, li, li *';
  const DIALOG_SCOPE = '[role="dialog"] *, [role="alertdialog"] *, [class*="Modal" i] *, [class*="Dialog" i] *';

  async function deleteThisVideo() {
    const more = await waitFor(findMore, 12000);
    if (!more) return "could not find the \u201c...\u201d menu on the video";
    fire(more);
    const item = await waitFor(() => deleteTexts(MENU_SCOPE)[0], 5000);
    if (!item) return "could not find \u201cDelete\u201d in the menu (is this video yours?)";
    fire(item);
    const ok = await waitFor(() => deleteTexts(DIALOG_SCOPE).pop(), 5000);
    if (!ok) return "could not find the delete confirmation";
    fire(ok);
    const gone = await waitFor(() => deleteTexts(DIALOG_SCOPE).length === 0, 10000);
    if (!gone) return "TikTok did not confirm the delete";
    return "";
  }

  async function resume() {
    const q = await store.get();
    if (!q || !q.active) return;
    if (!q.urls.length) {
      await store.clear();
      showStatus("Done. Deleted " + q.done + " of " + q.total + ".", false);
      setTimeout(hideStatus, 6000);
      return;
    }
    showStatus("Deleting " + (q.done + 1) + " of " + q.total + "...", true);
    const head = q.urls[0];

    if (idOf(location.pathname) !== idOf(head)) {
      /* wrong page: go to the next video of the list (guard against loops) */
      q.nav = (q.nav || 0) + 1;
      if (q.nav > 4) {
        await store.clear();
        showStatus("Stopped: could not open the next video.", false);
        return;
      }
      await store.set(q);
      location.href = head;
      return;
    }

    await sleep(1500);
    const again = await store.get(); /* the person may have pressed stop meanwhile */
    if (!again || !again.active) return;
    const problem = await deleteThisVideo();
    const now = await store.get();
    if (!now || !now.active) return;
    if (problem) {
      await store.clear();
      showStatus("Stopped: " + problem + ". Nothing else was deleted. " + now.done + " done so far.", false);
      return;
    }
    now.urls.shift();
    now.done += 1;
    now.nav = 0;
    await store.set(now);
    await sleep(1200);
    if (now.urls.length) location.href = now.urls[0];
    else {
      await store.clear();
      showStatus("Done. Deleted " + now.done + " of " + now.total + ".", false);
      setTimeout(() => {
        hideStatus();
        location.href = "https://www.tiktok.com/@" + myHandle();
      }, 3000);
    }
  }

  /* keep tick boxes on newly loaded videos */
  let t = null;
  const kick = () => {
    clearTimeout(t);
    t = setTimeout(paintBoxes, 300);
  };
  const boot = () => {
    new MutationObserver(kick).observe(document.body, { childList: true, subtree: true });
    resume();
  };
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
})();
