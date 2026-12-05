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
    fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(msg.pageUrl)}&hd=1`)
      .then((res) => res.json())
      .then((json) => {
        if (json && json.code === 0 && json.data) {
          sendResponse({
            ok: true,
            videoUrl: json.data.hdplay || json.data.play || "",
            audioUrl: json.data.music || (json.data.music_info && json.data.music_info.play) || "",
            title: json.data.title || "kerotok_video"
          });
        } else {
          sendResponse({ ok: false, error: "Could not resolve clean media URL." });
        }
      })
      .catch((err) => {
        sendResponse({ ok: false, error: String(err) });
      });
    return true;
  }
});
