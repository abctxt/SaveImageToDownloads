chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "saveImageToDownloads",
    title: "Save Image to Downloads",
    contexts: ["image"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "saveImageToDownloads" && info.srcUrl) {
    chrome.downloads.download({
      url: info.srcUrl,
      saveAs: false
    });
  }
});
