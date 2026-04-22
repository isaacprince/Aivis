const deepClone = (value) => JSON.parse(JSON.stringify(value));

function normalizeSettings(rawSettings) {
  const global = {
    ...deepClone(DEFAULT_PROFILE_SETTINGS),
    ...(rawSettings?.global || {})
  };
  const sites = rawSettings?.sites && typeof rawSettings.sites === "object" ? rawSettings.sites : {};
  return { global, sites };
}

async function getAllSettings() {
  const result = await chrome.storage.sync.get(STORAGE_KEYS.SETTINGS);
  const settings = normalizeSettings(result[STORAGE_KEYS.SETTINGS]);
  return settings;
}

async function saveAllSettings(settings) {
  const normalized = normalizeSettings(settings);
  await chrome.storage.sync.set({ [STORAGE_KEYS.SETTINGS]: normalized });
  return normalized;
}

async function getSettingsForUrl(url) {
  const hostname = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return "";
    }
  })();
  const settings = await getAllSettings();
  const siteSettings = hostname ? settings.sites[hostname] : null;
  return {
    hostname,
    settings: {
      ...settings.global,
      ...(siteSettings || {})
    }
  };
}

async function updateGlobalSettings(patch) {
  const settings = await getAllSettings();
  settings.global = { ...settings.global, ...patch };
  return saveAllSettings(settings);
}

async function updateSiteSettings(hostname, patch) {
  const settings = await getAllSettings();
  settings.sites[hostname] = {
    ...deepClone(DEFAULT_PROFILE_SETTINGS),
    ...(settings.sites[hostname] || {}),
    ...patch
  };
  return saveAllSettings(settings);
}
