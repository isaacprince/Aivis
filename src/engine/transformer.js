const AIVIS_STYLE_ID = "aivis-style-overrides";

function getOrCreateStyleTag() {
  let styleTag = document.getElementById(AIVIS_STYLE_ID);
  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.id = AIVIS_STYLE_ID;
    document.documentElement.appendChild(styleTag);
  }
  return styleTag;
}

function buildCss(settings) {
  const enabled = settings.enabled !== false;
  if (!enabled) {
    return "";
  }

  const brightness = Number(settings.brightness || 1);
  const contrast = Number(settings.contrast || 1);
  const saturation = Number(settings.saturation || 1);
  const fontScale = Number(settings.fontScale || 1);
  const spacing = Number(settings.spacing || 1);
  const profileFilter = resolveProfileFilter(settings.profile);

  const filterParts = [`brightness(${brightness})`, `contrast(${contrast})`, `saturate(${saturation})`];
  if (profileFilter) {
    filterParts.push(profileFilter);
  }

  return `
    :root {
      --aivis-font-scale: ${fontScale};
      --aivis-spacing-scale: ${spacing};
    }
    html {
      filter: ${filterParts.join(" ")};
    }
    body, p, li, button, input, textarea, select, a, span {
      font-size: calc(1em * var(--aivis-font-scale)) !important;
      line-height: calc(1.2em * var(--aivis-spacing-scale)) !important;
      letter-spacing: calc(0.02em * var(--aivis-spacing-scale)) !important;
    }
  `;
}

function applyTransformations(settings) {
  const css = buildCss(settings);
  const styleTag = getOrCreateStyleTag();
  styleTag.textContent = css;
}
