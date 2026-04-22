function sendMessageToTab(tabId, message) {
  return chrome.tabs.sendMessage(tabId, message);
}

function queryActiveTab() {
  return chrome.tabs.query({ active: true, currentWindow: true }).then((tabs) => tabs[0] || null);
}
