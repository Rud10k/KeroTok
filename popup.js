const DEFAULT_SETTINGS = {
  editMode: false,
  removeMode: false,
  accentEnabled: false,
  accentColor: "#0088ff",
  followBounce: true,
  searchBounce: true,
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
  customTabIcon: ""
};

const GITHUB_URL = "https://github.com/Rud10k/KeroTok";
const TIKTOK_URL = "https://www.tiktok.com/@rudolf_the_tiktoker";

const accentColorPicker = document.getElementById("accentColorPicker");
const accentSwitch = document.getElementById("accentSwitch");
const downloadVideoBtn = document.getElementById("downloadVideoBtn");
const downloadAudioBtn = document.getElementById("downloadAudioBtn");
const editModeBtn = document.getElementById("editModeBtn");
const removeModeBtn = document.getElementById("removeModeBtn");
const resetPosBtn = document.getElementById("resetPosBtn");
const clockEnabledSwitch = document.getElementById("clockEnabledSwitch");
const dockMinimizedSwitch = document.getElementById("dockMinimizedSwitch");
const dockHiddenSwitch = document.getElementById("dockHiddenSwitch");
const preventTabPauseSwitch = document.getElementById("preventTabPauseSwitch");
const dynamicAudioSwitch = document.getElementById("dynamicAudioSwitch");
const followBounceSwitch = document.getElementById("followBounceSwitch");
const searchBounceSwitch = document.getElementById("searchBounceSwitch");
const autoScrollSwitch = document.getElementById("autoScrollSwitch");
const hideVideoMetaSwitch = document.getElementById("hideVideoMetaSwitch");
const cleanViewSwitch = document.getElementById("cleanViewSwitch");
const cinemaModeSwitch = document.getElementById("cinemaModeSwitch");
const makeVideoBiggerSwitch = document.getElementById("makeVideoBiggerSwitch");
const speedSlider = document.getElementById("speedSlider");
const speedValueBadge = document.getElementById("speedValueBadge");
const customBgSwitch = document.getElementById("customBgSwitch");
const customBgUrlInput = document.getElementById("customBgUrlInput");
const customBgFileInput = document.getElementById("customBgFileInput");
const clearBgBtn = document.getElementById("clearBgBtn");
const customTabTitleInput = document.getElementById("customTabTitleInput");
const customTabIconInput = document.getElementById("customTabIconInput");
const customTabIconFileInput = document.getElementById("customTabIconFileInput");
const resetTabBtn = document.getElementById("resetTabBtn");
const applyReloadBtn = document.getElementById("applyReloadBtn");
const openGithubBtn = document.getElementById("openGithubBtn");
const openTiktokBtn = document.getElementById("openTiktokBtn");

let state = { ...DEFAULT_SETTINGS };

function setSwitchUI(el, isOn) {
  if (!el) return;
  el.classList.toggle("is-on", Boolean(isOn));
  el.setAttribute("aria-checked", isOn ? "true" : "false");
  const txt = el.querySelector(".pill-text");
  if (txt) txt.textContent = isOn ? "on" : "off";
}

function effectiveAccent() {
  return state.accentEnabled ? (state.accentColor || "#0088ff") : "#fe2c55";
}

function syncUI() {
  document.documentElement.style.setProperty("--kt-accent", effectiveAccent());
  accentColorPicker.value = state.accentColor || "#0088ff";

  setSwitchUI(accentSwitch, state.accentEnabled);
  setSwitchUI(clockEnabledSwitch, state.clockEnabled);
  setSwitchUI(dockMinimizedSwitch, state.dockMinimized);
  setSwitchUI(dockHiddenSwitch, state.dockHidden);
  setSwitchUI(preventTabPauseSwitch, state.preventTabPause);
  setSwitchUI(dynamicAudioSwitch, state.dynamicAudio);
  setSwitchUI(followBounceSwitch, state.followBounce);
  setSwitchUI(searchBounceSwitch, state.searchBounce);
  setSwitchUI(autoScrollSwitch, state.autoScroll);
  setSwitchUI(hideVideoMetaSwitch, state.hideVideoMeta);
  setSwitchUI(cleanViewSwitch, state.cleanView);
  setSwitchUI(cinemaModeSwitch, state.cinemaMode);
  setSwitchUI(makeVideoBiggerSwitch, state.makeVideoBigger);
  setSwitchUI(customBgSwitch, state.customBgEnabled);

  editModeBtn.textContent = state.editMode
    ? "Edit UI (currently on)"
    : "Edit UI (currently off)";

  removeModeBtn.textContent = state.removeMode
    ? "Remove elements mode (currently on)"
    : "Remove elements mode (currently off)";

  const spd = parseFloat(state.playbackSpeed) || 1;
  speedSlider.value = String(spd);
  speedValueBadge.textContent = `${spd}x`;

  if (document.activeElement !== customBgUrlInput) {
    customBgUrlInput.value = state.customBgUrl || "";
  }
  if (document.activeElement !== customTabTitleInput) {
    customTabTitleInput.value = state.customTabTitle || "";
  }
  if (document.activeElement !== customTabIconInput) {
    customTabIconInput.value = state.customTabIcon || "";
  }
}

function broadcast(type, payload) {
  chrome.tabs.query({ url: "*://*.tiktok.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, { type, settings: payload }).catch(() => {});
    });
  });
}

function saveAndSend(partial) {
  state = { ...state, ...partial };
  const payload = {
    ...state,
    accentColor: effectiveAccent()
  };
  chrome.storage.local.set(state);
  syncUI();
  broadcast("UPDATE_KEROTOK", payload);
}

chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
  state = { ...DEFAULT_SETTINGS, ...items };
  syncUI();
});

accentColorPicker.addEventListener("input", (e) => {
  saveAndSend({ accentColor: e.target.value, accentEnabled: true });
});

accentSwitch.addEventListener("click", () => {
  saveAndSend({ accentEnabled: !state.accentEnabled });
});

downloadVideoBtn.addEventListener("click", () => {
  broadcast("TRIGGER_DL_NO_WM", {});
});

downloadAudioBtn.addEventListener("click", () => {
  broadcast("TRIGGER_DL_AUDIO_MP3", {});
});

editModeBtn.addEventListener("click", () => {
  const next = !state.editMode;
  saveAndSend({ editMode: next, removeMode: next ? false : state.removeMode });
});

removeModeBtn.addEventListener("click", () => {
  const next = !state.removeMode;
  saveAndSend({ removeMode: next, editMode: next ? false : state.editMode });
});

resetPosBtn.addEventListener("click", () => {
  chrome.storage.local.set({ buttonPositions: {}, removedSelectors: [] });
  broadcast("RESET_KEROTOK_POS", {});
});

clockEnabledSwitch.addEventListener("click", () => {
  saveAndSend({ clockEnabled: !state.clockEnabled });
});

dockMinimizedSwitch.addEventListener("click", () => {
  saveAndSend({ dockMinimized: !state.dockMinimized });
});

dockHiddenSwitch.addEventListener("click", () => {
  saveAndSend({ dockHidden: !state.dockHidden });
});

preventTabPauseSwitch.addEventListener("click", () => {
  saveAndSend({ preventTabPause: !state.preventTabPause });
});

dynamicAudioSwitch.addEventListener("click", () => {
  saveAndSend({ dynamicAudio: !state.dynamicAudio });
});

followBounceSwitch.addEventListener("click", () => {
  saveAndSend({ followBounce: !state.followBounce });
});

searchBounceSwitch.addEventListener("click", () => {
  saveAndSend({ searchBounce: !state.searchBounce });
});

autoScrollSwitch.addEventListener("click", () => {
  saveAndSend({ autoScroll: !state.autoScroll });
});

hideVideoMetaSwitch.addEventListener("click", () => {
  saveAndSend({ hideVideoMeta: !state.hideVideoMeta });
});

cleanViewSwitch.addEventListener("click", () => {
  saveAndSend({ cleanView: !state.cleanView });
});

cinemaModeSwitch.addEventListener("click", () => {
  saveAndSend({ cinemaMode: !state.cinemaMode });
});

makeVideoBiggerSwitch.addEventListener("click", () => {
  saveAndSend({ makeVideoBigger: !state.makeVideoBigger });
});

speedSlider.addEventListener("input", (e) => {
  const nextSpeed = parseFloat(e.target.value) || 1;
  saveAndSend({ playbackSpeed: nextSpeed });
});

customBgSwitch.addEventListener("click", () => {
  saveAndSend({ customBgEnabled: !state.customBgEnabled });
});

customBgUrlInput.addEventListener("input", (e) => {
  const val = e.target.value.trim();
  saveAndSend({ customBgUrl: val, customBgEnabled: Boolean(val) });
});

customBgFileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    saveAndSend({ customBgUrl: dataUrl, customBgEnabled: true });
  };
  reader.readAsDataURL(file);
});

clearBgBtn.addEventListener("click", () => {
  saveAndSend({ customBgUrl: "", customBgEnabled: false });
});

customTabTitleInput.addEventListener("input", (e) => {
  saveAndSend({ customTabTitle: e.target.value });
});

customTabIconInput.addEventListener("input", (e) => {
  saveAndSend({ customTabIcon: e.target.value.trim() });
});

customTabIconFileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    saveAndSend({ customTabIcon: String(reader.result || "") });
  };
  reader.readAsDataURL(file);
});

resetTabBtn.addEventListener("click", () => {
  saveAndSend({ customTabTitle: "", customTabIcon: "" });
});

applyReloadBtn.addEventListener("click", () => {
  const payload = { ...state, accentColor: effectiveAccent() };
  chrome.storage.local.set(payload, () => {
    chrome.tabs.query({ url: "*://*.tiktok.com/*" }, (tabs) => {
      if (tabs.length) {
        tabs.forEach((tab) => chrome.tabs.reload(tab.id));
      } else {
        chrome.tabs.query({ active: true, currentWindow: true }, (activeTabs) => {
          if (activeTabs[0] && activeTabs[0].id) {
            chrome.tabs.reload(activeTabs[0].id);
          }
        });
      }
    });
  });
});

openGithubBtn.addEventListener("click", () => {
  chrome.tabs.create({ url: GITHUB_URL });
});

openTiktokBtn.addEventListener("click", () => {
  chrome.tabs.create({ url: TIKTOK_URL });
});
