const GITHUB_URL = "https://github.com/Rud10k/KeroTok";
const TIKTOK_URL = "https://www.tiktok.com/@rudolf_the_tiktoker";
const DISCORD_URL = "https://discord.gg/HvdhshUXb";
const statusEl = document.getElementById("status");

function say(text) {
  statusEl.textContent = text;
}

function withTikTokTab(done) {
  chrome.tabs.query({ url: "*://*.tiktok.com/*" }, (tabs) => {
    done(tabs && tabs.length ? "" : " Open tiktok.com to see it.");
  });
}

document.getElementById("showPanelBtn").addEventListener("click", () => {
  chrome.storage.local.set({ dockHidden: false, dockMinimized: false }, () => {
    withTikTokTab((extra) => say("Panel is on." + extra));
  });
});

document.getElementById("resetPanelBtn").addEventListener("click", () => {
  chrome.storage.local.set({ dockPos: null, dockHidden: false }, () => {
    withTikTokTab((extra) => say("Panel moved back to the left." + extra));
  });
});

document.getElementById("openGithubBtn").addEventListener("click", () => chrome.tabs.create({ url: GITHUB_URL }));
document.getElementById("openTiktokBtn").addEventListener("click", () => chrome.tabs.create({ url: TIKTOK_URL }));
document.getElementById("openDiscordBtn").addEventListener("click", () => chrome.tabs.create({ url: DISCORD_URL }));
