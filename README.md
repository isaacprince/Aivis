# Aivis Chrome Extension Scaffold

Initial Manifest V3 scaffold for a visual accessibility extension based on `Aivis.md`.

## Current Scope

- Popup controls for profile and real-time adjustment sliders
- Background service worker for state, storage, and message routing
- Content script with transformation hook + DOM observer
- Modular transformation engine starter
- Chrome sync storage model (`global` + `sites`)

## Load In Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this project folder (`shipW_AI`)

## Project Structure

- `manifest.json`
- `src/background/service-worker.js`
- `src/content/content-script.js`
- `src/engine/*`
- `src/shared/*`
- `src/popup/*`
- `src/options/*`

## Next Build Steps

- Replace placeholder profile filters with validated color correction matrices
- Add per-tab enable/disable state
- Add accessibility heuristics (low contrast + readability detection)
- Add test coverage (unit + integration for pipeline and messaging)
