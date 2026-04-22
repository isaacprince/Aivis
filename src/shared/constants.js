const MESSAGE_TYPES = Object.freeze({
  INIT: "INIT",
  GET_SETTINGS: "GET_SETTINGS",
  UPDATE_SETTINGS: "UPDATE_SETTINGS",
  APPLY_TRANSFORM: "APPLY_TRANSFORM",
  TOGGLE_EXTENSION: "TOGGLE_EXTENSION"
});

const PROFILE_TYPES = Object.freeze({
  NONE: "none",
  PROTANOPIA: "protanopia",
  DEUTERANOPIA: "deuteranopia",
  TRITANOPIA: "tritanopia",
  ACHROMATOPSIA: "achromatopsia"
});

const DEFAULT_PROFILE_SETTINGS = Object.freeze({
  profile: PROFILE_TYPES.NONE,
  contrast: 1,
  brightness: 1,
  saturation: 1,
  fontScale: 1,
  spacing: 1,
  enabled: true
});

const STORAGE_KEYS = Object.freeze({
  SETTINGS: "aivis.settings"
});
