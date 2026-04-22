async function renderSettings() {
  const data = await chrome.storage.sync.get(STORAGE_KEYS.SETTINGS);
  const current = data[STORAGE_KEYS.SETTINGS] || {
    global: DEFAULT_PROFILE_SETTINGS,
    sites: {}
  };
  document.getElementById("settings").textContent = JSON.stringify(current, null, 2);
}

renderSettings();
