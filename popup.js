const DEFAULT_SETTINGS = {
  editMode: false,
  accentEnabled: false,
  accentColor: "#0088ff",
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
  hidePhotos: false
};

const GITHUB_URL = "https://github.com/Rud10k/KeroTok";
const TIKTOK_URL = "https://www.tiktok.com/@rudolf_the_tiktoker";

const accentColorPicker = document.getElementById("accentColorPicker");
const accentSwitch = document.getElementById("accentSwitch");
const editModeBtn = document.getElementById("editModeBtn");
const resetPosBtn = document.getElementById("resetPosBtn");
const followBounceSwitch = document.getElementById("followBounceSwitch");
const autoScrollSwitch = document.getElementById("autoScrollSwitch");
const dockHiddenSwitch = document.getElementById("dockHiddenSwitch");
const cleanViewSwitch = document.getElementById("cleanViewSwitch");
const cinemaModeSwitch = document.getElementById("cinemaModeSwitch");
const makeVideoBiggerSwitch = document.getElementById("makeVideoBiggerSwitch");
const fakeVerifySwitch = document.getElementById("fakeVerifySwitch");
const speedSlider = document.getElementById("speedSlider");
const speedValueBadge = document.getElementById("speedValueBadge");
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
  setSwitchUI(followBounceSwitch, state.followBounce);
  setSwitchUI(autoScrollSwitch, state.autoScroll);
  setSwitchUI(dockHiddenSwitch, state.dockHidden);
  setSwitchUI(cleanViewSwitch, state.cleanView);
  setSwitchUI(cinemaModeSwitch, state.cinemaMode);
  setSwitchUI(makeVideoBiggerSwitch, state.makeVideoBigger);
  setSwitchUI(fakeVerifySwitch, state.fakeVerification);

  editModeBtn.textContent = state.editMode
    ? "edit UI (right now turn on)"
    : "edit UI (right now turn off)";

  const spd = parseFloat(state.playbackSpeed) || 1;
  speedSlider.value = String(spd);
  speedValueBadge.textContent = `${spd}x`;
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

editModeBtn.addEventListener("click", () => {
  saveAndSend({ editMode: !state.editMode });
});

resetPosBtn.addEventListener("click", () => {
  chrome.storage.local.set({ buttonPositions: {} });
  broadcast("RESET_KEROTOK_POS", {});
});

followBounceSwitch.addEventListener("click", () => {
  saveAndSend({ followBounce: !state.followBounce });
});

autoScrollSwitch.addEventListener("click", () => {
  saveAndSend({ autoScroll: !state.autoScroll });
});

dockHiddenSwitch.addEventListener("click", () => {
  saveAndSend({ dockHidden: !state.dockHidden });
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

fakeVerifySwitch.addEventListener("click", () => {
  saveAndSend({ fakeVerification: !state.fakeVerification });
});

speedSlider.addEventListener("input", (e) => {
  const nextSpeed = parseFloat(e.target.value) || 1;
  saveAndSend({ playbackSpeed: nextSpeed });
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
