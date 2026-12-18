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
