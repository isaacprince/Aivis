let currentSettings = { ...DEFAULT_PROFILE_SETTINGS };
let mutationObserver = null;
let rafToken = null;

function scheduleApply() {
  if (rafToken) {
    return;
  }
  rafToken = requestAnimationFrame(() => {
    rafToken = null;
    applyTransformations(currentSettings);
  });
}

function startDomObserver() {
  if (mutationObserver) {
    return;
  }
  mutationObserver = new MutationObserver(() => {
    scheduleApply();
  });
  mutationObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true
  });
}

function handleApplyTransform(nextSettings) {
  currentSettings = { ...currentSettings, ...(nextSettings || {}) };
  scheduleApply();
}

chrome.runtime.onMessage.addListener((message) => {
  if (message?.type === MESSAGE_TYPES.APPLY_TRANSFORM) {
    handleApplyTransform(message.payload);
  }
});

chrome.runtime
  .sendMessage({ type: MESSAGE_TYPES.GET_SETTINGS })
  .then((response) => {
    if (response?.ok && response.settings) {
      currentSettings = response.settings;
    }
    applyTransformations(currentSettings);
    startDomObserver();
  })
  .catch(() => {
    applyTransformations(currentSettings);
    startDomObserver();
  });
