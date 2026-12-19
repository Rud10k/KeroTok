chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg) return;

  if (msg.type === "DOWNLOAD_DIRECT_MEDIA" && msg.url) {
    chrome.downloads.download(
      {
        url: msg.url,
        filename: msg.filename || `kerotok_media_${Date.now()}.mp4`,
        saveAs: false
      },
      (downloadId) => {
        if (chrome.runtime.lastError) {
          sendResponse({ ok: false, error: chrome.runtime.lastError.message });
        } else {
          sendResponse({ ok: true, downloadId });
        }
      }
    );
    return true;
  }

  if (msg.type === "RESOLVE_TIKTOK_MEDIA" && msg.pageUrl) {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let lastError = "Could not resolve clean media URL.";
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(msg.pageUrl)}&hd=1`);
          const json = await res.json();
          if (json && json.code === 0 && json.data) {
            sendResponse({
              ok: true,
              videoUrl: json.data.hdplay || json.data.play || "",
              audioUrl: json.data.music || (json.data.music_info && json.data.music_info.play) || "",
              title: json.data.title || "kerotok_video"
            });
            return;
          }
          lastError = (json && json.msg) ? String(json.msg) : lastError;
        } catch (err) {
          lastError = String(err);
        }
        await wait(1500); /* tikwm allows about 1 request per second */
      }
      sendResponse({ ok: false, error: lastError });
    })();
    return true;
  }

  if (msg.type === "GET_VIDEO_INFO" && msg.pageUrl) {
    fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(msg.pageUrl)}`)
      .then((res) => res.json())
      .then((json) => {
        if (json && json.code === 0 && json.data) {
          /* privacy: location / region is intentionally never read or returned */
          sendResponse({
            ok: true,
            author: (json.data.author && json.data.author.unique_id) || "",
            createTime: json.data.create_time || 0,
            title: json.data.title || ""
          });
        } else {
          sendResponse({ ok: false });
        }
      })
      .catch(() => sendResponse({ ok: false }));
    return true;
  }
});

/* ======================================================================
   KeroTok 3.8.0 - profile switcher (max 3 accounts)
   How it works, in plain words:
   - you log in to TikTok yourself, normally, on tiktok.com
   - KeroTok keeps a copy of that login cookie list ONLY in this browser
     (chrome.storage.local). Nothing is ever sent anywhere.
   - switching puts the saved cookies back and opens a new window, so you
     are logged in without typing the password again.
   - "Forget" in the panel deletes a saved profile for good.
   ====================================================================== */
const KT_MAX_PROFILES = 3;
const KT_DOMAIN = "tiktok.com";
let ktQueue = Promise.resolve();

function ktRun(fn) {
  const next = ktQueue.then(fn, fn);
  ktQueue = next.catch(() => {});
  return next;
}

async function ktStore() {
  const { ktProfiles } = await chrome.storage.local.get("ktProfiles");
  if (ktProfiles && Array.isArray(ktProfiles.slots)) return ktProfiles;
  return { slots: [], activeId: null };
}

function ktSaveStore(store) {
  return chrome.storage.local.set({ ktProfiles: store });
}

function ktPublic(store) {
  return {
    max: KT_MAX_PROFILES,
    activeId: store.activeId,
    slots: store.slots.map((s) => ({ id: s.id, handle: s.handle, savedAt: s.savedAt }))
  };
}

async function ktSnapshot() {
  const all = await chrome.cookies.getAll({ domain: KT_DOMAIN });
  return all.map((c) => ({
    name: c.name,
    value: c.value,
    domain: c.domain,
    path: c.path,
    secure: c.secure,
    httpOnly: c.httpOnly,
    hostOnly: c.hostOnly,
    sameSite: c.sameSite,
    expirationDate: c.expirationDate
  }));
}

function ktHasSession(cookies) {
  return cookies.some((c) => c.name === "sessionid" && c.value);
}

function ktCookieUrl(c) {
  return `http${c.secure ? "s" : ""}://${c.domain.replace(/^\./, "")}${c.path}`;
}

async function ktClearCookies() {
  const all = await chrome.cookies.getAll({ domain: KT_DOMAIN });
  await Promise.all(
    all.map((c) => chrome.cookies.remove({ url: ktCookieUrl(c), name: c.name }).catch(() => null))
  );
}

async function ktRestoreCookies(cookies) {
  for (const c of cookies) {
    const details = {
      url: ktCookieUrl(c),
      name: c.name,
      value: c.value,
      path: c.path,
      secure: c.secure,
      httpOnly: c.httpOnly,
      sameSite: c.sameSite
    };
    if (!c.hostOnly) details.domain = c.domain;
    if (c.expirationDate) details.expirationDate = c.expirationDate;
    try {
      await chrome.cookies.set(details);
    } catch (_) { /* skip one bad cookie, keep going */ }
  }
}

/* keep the saved copy of the account you are using fresh */
async function ktRefreshActive(store) {
  if (!store.activeId) return;
  const slot = store.slots.find((s) => s.id === store.activeId);
  if (!slot) return;
  const now = await ktSnapshot();
  if (ktHasSession(now)) {
    slot.cookies = now;
    slot.savedAt = Date.now();
  }
}

function ktNewId() {
  return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

async function ktSync(handle) {
  const store = await ktStore();
  const now = await ktSnapshot();
  if (!ktHasSession(now)) {
    store.activeId = null;
    await ktSaveStore(store);
    return ktPublic(store);
  }
  const clean = String(handle || "").replace(/^@/, "").trim().toLowerCase();
  if (!clean) return ktPublic(store);
  let slot = store.slots.find((s) => s.handle.toLowerCase() === clean);
  if (!slot) {
    if (store.slots.length >= KT_MAX_PROFILES) return { ...ktPublic(store), ignored: true };
    slot = { id: ktNewId(), handle: String(handle).replace(/^@/, "").trim(), cookies: [], savedAt: 0 };
    store.slots.push(slot);
  }
  slot.cookies = now;
  slot.savedAt = Date.now();
  store.activeId = slot.id;
  await ktSaveStore(store);
  return ktPublic(store);
}

async function ktOpenWindow(url) {
  await chrome.windows.create({ url, focused: true });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || typeof msg.type !== "string" || msg.type.indexOf("KT_PROFILE") !== 0) return;

  ktRun(async () => {
    const store = await ktStore();

    if (msg.type === "KT_PROFILES_GET") {
      return ktPublic(store);
    }

    if (msg.type === "KT_PROFILE_SYNC") {
      return ktSync(msg.handle);
    }

    if (msg.type === "KT_PROFILE_ADD") {
      if (store.slots.length >= KT_MAX_PROFILES) throw new Error("Max " + KT_MAX_PROFILES + " profiles.");
      await ktRefreshActive(store);
      store.activeId = null;
      await ktSaveStore(store);
      await ktClearCookies();
      await ktOpenWindow("https://www.tiktok.com/login");
      return ktPublic(store);
    }

    if (msg.type === "KT_PROFILE_SWITCH") {
      const target = store.slots.find((s) => s.id === msg.id);
      if (!target) throw new Error("Profile not found.");
      if (store.activeId === target.id) {
        await ktOpenWindow("https://www.tiktok.com/");
        return ktPublic(store);
      }
      await ktRefreshActive(store);
      await ktClearCookies();
      await ktRestoreCookies(target.cookies || []);
      store.activeId = target.id;
      await ktSaveStore(store);
      await ktOpenWindow("https://www.tiktok.com/");
      return ktPublic(store);
    }

    if (msg.type === "KT_PROFILE_FORGET") {
      store.slots = store.slots.filter((s) => s.id !== msg.id);
      if (store.activeId === msg.id) store.activeId = null;
      await ktSaveStore(store);
      return ktPublic(store);
    }

    throw new Error("Unknown profile action.");
  })
    .then((state) => sendResponse({ ok: true, state }))
    .catch((err) => sendResponse({ ok: false, error: String(err && err.message ? err.message : err) }));

  return true;
});
