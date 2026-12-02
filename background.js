chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === "DOWNLOAD_DIRECT_MEDIA" && msg.url) {
    chrome.downloads.download({
      url: msg.url,
      filename: msg.filename || `kerotok_video_${Date.now()}.mp4`,
      saveAs: false
    }, () => {});
  }
});
