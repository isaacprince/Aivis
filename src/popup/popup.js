const controls = {
  enabled: document.getElementById("enabled"),
  profile: document.getElementById("profile"),
  contrast: document.getElementById("contrast"),
  brightness: document.getElementById("brightness"),
  saturation: document.getElementById("saturation"),
  fontScale: document.getElementById("fontScale"),
  spacing: document.getElementById("spacing"),
  siteScope: document.getElementById("siteScope")
};

const readouts = {
  contrast: document.getElementById("contrastOut"),
  brightness: document.getElementById("brightnessOut"),
  saturation: document.getElementById("saturationOut"),
  fontScale: document.getElementById("fontScaleOut"),
  spacing: document.getElementById("spacingOut")
};

function formatValue(key, value) {
  const n = Number(value);
  if (Number.isNaN(n)) return "—";
  if (key === "contrast" || key === "brightness" || key === "saturation" || key === "fontScale" || key === "spacing") {
    return n.toFixed(1);
  }
  return String(n);
}

function updateReadouts() {
  Object.entries(readouts).forEach(([key, el]) => {
    if (!el || !controls[key]) return;
    el.textContent = formatValue(key, controls[key].value);
  });
}

function readControlValues() {
  return {
    enabled: controls.enabled.checked,
    profile: controls.profile.value,
    contrast: Number(controls.contrast.value),
    brightness: Number(controls.brightness.value),
    saturation: Number(controls.saturation.value),
    fontScale: Number(controls.fontScale.value),
    spacing: Number(controls.spacing.value),
    scope: controls.siteScope.checked ? "site" : "global"
  };
}

function writeControlValues(settings) {
  controls.enabled.checked = settings.enabled !== false;
  controls.profile.value = settings.profile || DEFAULT_PROFILE_SETTINGS.profile;
  controls.contrast.value = String(settings.contrast ?? DEFAULT_PROFILE_SETTINGS.contrast);
  controls.brightness.value = String(settings.brightness ?? DEFAULT_PROFILE_SETTINGS.brightness);
  controls.saturation.value = String(settings.saturation ?? DEFAULT_PROFILE_SETTINGS.saturation);
  controls.fontScale.value = String(settings.fontScale ?? DEFAULT_PROFILE_SETTINGS.fontScale);
  controls.spacing.value = String(settings.spacing ?? DEFAULT_PROFILE_SETTINGS.spacing);
  updateReadouts();
}

function sendUpdate() {
  updateReadouts();
  const payload = readControlValues();
  chrome.runtime.sendMessage({
    type: MESSAGE_TYPES.UPDATE_SETTINGS,
    payload
  });
}

function attachListeners() {
  Object.entries(controls).forEach(([name, el]) => {
    if (!el) return;
    if (name === "siteScope") {
      el.addEventListener("change", sendUpdate);
      return;
    }
    const eventName = el.type === "range" ? "input" : "change";
    el.addEventListener(eventName, sendUpdate);
  });
}

async function bootstrap() {
  const response = await chrome.runtime.sendMessage({ type: MESSAGE_TYPES.GET_SETTINGS });
  if (response?.ok && response.settings) {
    writeControlValues(response.settings);
  } else {
    writeControlValues(DEFAULT_PROFILE_SETTINGS);
  }
  attachListeners();
}

bootstrap().catch(() => {
  writeControlValues(DEFAULT_PROFILE_SETTINGS);
  attachListeners();
});
