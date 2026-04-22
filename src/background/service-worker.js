importScripts("../shared/constants.js", "../shared/storage.js", "../shared/messaging.js");

async function applySettingsToTab(tabId, settings) {
  try {
    await sendMessageToTab(tabId, {
      type: MESSAGE_TYPES.APPLY_TRANSFORM,
      payload: settings
    });
  } catch (error) {
    // Ignore pages where content script cannot run (e.g., chrome://).
    console.debug("Aivis: failed to message tab", tabId, error);
  }
}

async function handleGetSettings(sender) {
  const url = sender?.tab?.url || "";
  const { settings } = await getSettingsForUrl(url);
  return { ok: true, settings };
}

async function handleUpdateSettings(payload, sender) {
  const patch = payload || {};
  const scope = patch.scope || "global";
  const next = { ...patch };
  delete next.scope;

  if (scope === "site") {
    const tabUrl = sender?.tab?.url || "";
    const { hostname } = await getSettingsForUrl(tabUrl);
    if (hostname) {
      await updateSiteSettings(hostname, next);
    }
  } else {
    await updateGlobalSettings(next);
  }

  const { settings } = await getSettingsForUrl(sender?.tab?.url || "");
  if (sender?.tab?.id) {
    await applySettingsToTab(sender.tab.id, settings);
  }

  return { ok: true, settings };
}

async function handleToggleExtension(payload, sender) {
  const enabled = Boolean(payload?.enabled);
  await updateGlobalSettings({ enabled });
  const { settings } = await getSettingsForUrl(sender?.tab?.url || "");
  if (sender?.tab?.id) {
    await applySettingsToTab(sender.tab.id, settings);
  }
  return { ok: true, settings };
}

chrome.runtime.onInstalled.addListener(async () => {
  const settings = await getAllSettings();
  await saveAllSettings(settings);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    switch (message?.type) {
      case MESSAGE_TYPES.GET_SETTINGS: {
        sendResponse(await handleGetSettings(sender));
        break;
      }
      case MESSAGE_TYPES.UPDATE_SETTINGS: {
        sendResponse(await handleUpdateSettings(message.payload, sender));
        break;
      }
      case MESSAGE_TYPES.TOGGLE_EXTENSION: {
        sendResponse(await handleToggleExtension(message.payload, sender));
        break;
      }
      default:
        sendResponse({ ok: false, error: "Unknown message type" });
    }
  })().catch((error) => {
    sendResponse({ ok: false, error: error?.message || "Unhandled error" });
  });

  return true;
});
