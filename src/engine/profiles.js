const PROFILE_FILTERS = Object.freeze({
  [PROFILE_TYPES.NONE]: "",
  [PROFILE_TYPES.PROTANOPIA]: "url('#aivis-protanopia')",
  [PROFILE_TYPES.DEUTERANOPIA]: "url('#aivis-deuteranopia')",
  [PROFILE_TYPES.TRITANOPIA]: "url('#aivis-tritanopia')",
  [PROFILE_TYPES.ACHROMATOPSIA]: "grayscale(1)"
});

function resolveProfileFilter(profile) {
  return PROFILE_FILTERS[profile] ?? "";
}
