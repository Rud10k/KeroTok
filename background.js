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
          const d = json.data;
          const authorObj = d.author || {};
          sendResponse({
            ok: true,
            videoUrl: d.hdplay || d.play || "",
            audioUrl: d.music || (d.music_info && d.music_info.play) || "",
            title: d.title || "",
            region: d.region || d.location_created || "",
            createTime: d.create_time || 0,
            playCount: d.play_count ?? null,
            diggCount: d.digg_count ?? null,
            commentCount: d.comment_count ?? null,
            shareCount: d.share_count ?? null,
            duration: d.duration || 0,
            authorUniqueId: authorObj.unique_id || "",
            authorNickname: authorObj.nickname || ""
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
