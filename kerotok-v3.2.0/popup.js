const DEFAULT_SETTINGS = {
  editMode: false,
  accentColor: "#fe2c55",
  followBounce: true,
  autoScroll: false,
  playbackSpeed: 1,
  cleanView: false,
  cinemaMode: false,
  dockHidden: false
};

const toggleDockBtn = document.getElementById("toggleDockBtn");
const editModeBtn = document.getElementById("editModeBtn");
const resetPosBtn = document.getElementById("resetPosBtn");
const accentColorPicker = document.getElementById("accentColorPicker");
const followBounceCheck = document.getElementById("followBounceCheck");
const autoScrollCheck = document.getElementById("autoScrollCheck");
const cleanViewCheck = document.getElementById("cleanViewCheck");
const cinemaModeCheck = document.getElementById("cinemaModeCheck");
const speedSelect = document.getElementById("speedSelect");

let state = { ...DEFAULT_SETTINGS };

function syncUI() {
  if (state.dockHidden) {
    toggleDockBtn.textContent = "Show Corner UI (Currently Hidden)";
    toggleDockBtn.className = "show-btn";
  } else {
    toggleDockBtn.textContent = "Corner UI: Visible (Click to Hide)";
    toggleDockBtn.className = "";
  }
  editModeBtn.textContent = state.editMode ? "Button Dragging: ON" : "Button Dragging: OFF";
  accentColorPicker.value = state.accentColor || "#fe2c55";
  followBounceCheck.checked = Boolean(state.followBounce);
  autoScrollCheck.checked = Boolean(state.autoScroll);
  cleanViewCheck.checked = Boolean(state.cleanView);
  cinemaModeCheck.checked = Boolean(state.cinemaMode);
  speedSelect.value = String(state.playbackSpeed || 1);
}

function broadcast(type, payload) {
  chrome.tabs.query({ url: "*://*.tiktok.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, { type, settings: payload }).catch(() => {});
    });
  });
}

chrome.storage.local.get(DEFAULT_SETTINGS, (items) => {
  state = { ...DEFAULT_SETTINGS, ...items };
  syncUI();
});

toggleDockBtn.addEventListener("click", () => {
  state.dockHidden = !state.dockHidden;
  chrome.storage.local.set({ dockHidden: state.dockHidden });
  syncUI();
  broadcast("UPDATE_KEROTOK", state);
});

editModeBtn.addEventListener("click", () => {
  state.editMode = !state.editMode;
  chrome.storage.local.set({ editMode: state.editMode });
  syncUI();
  broadcast("UPDATE_KEROTOK", state);
});

resetPosBtn.addEventListener("click", () => {
  chrome.storage.local.set({ buttonPositions: {} });
  broadcast("RESET_KEROTOK_POS", {});
});

accentColorPicker.addEventListener("input", (e) => {
  state.accentColor = e.target.value;
  chrome.storage.local.set({ accentColor: state.accentColor });
  broadcast("UPDATE_KEROTOK", state);
});

followBounceCheck.addEventListener("change", (e) => {
  state.followBounce = e.target.checked;
  chrome.storage.local.set({ followBounce: state.followBounce });
  broadcast("UPDATE_KEROTOK", state);
});

autoScrollCheck.addEventListener("change", (e) => {
  state.autoScroll = e.target.checked;
  chrome.storage.local.set({ autoScroll: state.autoScroll });
  broadcast("UPDATE_KEROTOK", state);
});

cleanViewCheck.addEventListener("change", (e) => {
  state.cleanView = e.target.checked;
  chrome.storage.local.set({ cleanView: state.cleanView });
  broadcast("UPDATE_KEROTOK", state);
});

cinemaModeCheck.addEventListener("change", (e) => {
  state.cinemaMode = e.target.checked;
  chrome.storage.local.set({ cinemaMode: state.cinemaMode });
  broadcast("UPDATE_KEROTOK", state);
});

speedSelect.addEventListener("change", (e) => {
  state.playbackSpeed = parseFloat(e.target.value) || 1;
  chrome.storage.local.set({ playbackSpeed: state.playbackSpeed });
  broadcast("UPDATE_KEROTOK", state);
});
