# Visual Accessibility Chrome Extension
## System Architecture & Detailed Design

---

## 1. Architecture Overview

The system is a client-side Chrome extension built on Manifest V3. It operates entirely in the browser and modifies web pages in real time using content scripts, a service worker, and a modular transformation engine.

### Core Layers

1. Presentation Layer (Popup UI, Options Page)
2. Application Layer (State + Orchestration)
3. Transformation Engine (Core logic)
4. Browser Integration Layer (Chrome APIs)

---

## 2. System Components

### 2.1 Popup System (UI Layer)

**Purpose:** User interaction and control

**Responsibilities:**
- Profile selection (Protanopia, Deuteranopia, etc.)
- Real-time sliders (contrast, brightness, etc.)
- Toggle extension per tab

**Tech:**
- React (recommended) or Vanilla JS
- Chrome Extension APIs

**State Handling:**
- Local component state
- Sync with background via messaging

---

### 2.2 Background Service (Orchestrator)

**Type:** Service Worker (Manifest V3)

**Responsibilities:**
- Central state management
- Message routing
- Persisting settings
- Tab-specific configuration

**Key Modules:**
- Settings Manager
- Message Broker
- Storage Adapter

**Data Flow:**
Popup → Background → Content Script

---

### 2.3 Content Script System

**Purpose:** Executes transformations on web pages

**Responsibilities:**
- DOM scanning
- Style injection
- Applying filters
- Observing DOM changes

**Submodules:**
- DOM Scanner
- Style Injector
- Mutation Observer
- Element Classifier

---

### 2.4 Transformation Engine (Core System)

This is the most critical system. It is modular and stateless.

#### Subsystems:

##### A. Color Engine
- Color blindness correction
- Matrix transformations
- Palette remapping

##### B. Contrast Engine
- Luminance calculation
- Contrast ratio validation
- Auto-adjustment

##### C. Typography Engine
- Font scaling
- Line height adjustments
- Font replacement

##### D. Visual Filter Engine
- CSS filters
- Canvas/WebGL filters

##### E. Accessibility Heuristics Engine
- Detect low contrast
- Identify interactive elements
- Detect readability issues

---

### 2.5 Storage System

**API:** Chrome Storage (sync + local)

**Responsibilities:**
- Persist user preferences
- Store per-site overrides

**Data Model:**

```ts
interface Settings {
  global: ProfileSettings;
  sites: Record<string, ProfileSettings>;
}

interface ProfileSettings {
  profile: string;
  contrast: number;
  brightness: number;
  saturation: number;
  fontScale: number;
  spacing: number;
}
```

---

## 3. Detailed Data Flow

### 3.1 Initialization Flow

1. Extension loads
2. Background initializes settings
3. Content script injected
4. Content script requests settings
5. Background returns active profile
6. Transformation engine runs

---

### 3.2 User Interaction Flow

1. User adjusts slider in popup
2. Popup sends UPDATE_SETTINGS
3. Background updates storage
4. Background notifies active tab
5. Content script re-applies transformations

---

### 3.3 DOM Mutation Flow

1. Page updates dynamically
2. MutationObserver triggers
3. New nodes scanned
4. Transformations applied incrementally

---

## 4. Transformation Pipeline

Each element goes through a pipeline:

1. Element Detection
2. Style Extraction
3. Accessibility Analysis
4. Transformation Decision
5. Style Override

---

## 5. Core Algorithms

### 5.1 Element Classification

- Text nodes
- Interactive elements (buttons, links)
- Background containers

### 5.2 Color Adjustment Pipeline

1. Extract RGB
2. Apply color matrix (if profile active)
3. Check contrast ratio
4. Adjust if needed

### 5.3 Performance Strategy

- Batch DOM operations
- Cache computed styles
- Use requestAnimationFrame
- Throttle MutationObserver

---

## 6. Messaging Architecture

### Message Types

- INIT
- GET_SETTINGS
- UPDATE_SETTINGS
- APPLY_TRANSFORM
- TOGGLE_EXTENSION

### Example Schema

```ts
interface Message {
  type: string;
  payload?: any;
}
```

---

## 7. Security Model

- No external API calls
- No injection of remote scripts
- Strict CSP compliance
- Least privilege permissions

---

## 8. Performance Architecture

### Targets
- <100ms transformation
- Minimal layout thrashing

### Techniques
- Avoid forced reflows
- Inline styles instead of recalculating classes
- GPU acceleration via CSS filters

---

## 9. Extension Manifest (Simplified)

```json
{
  "manifest_version": 3,
  "name": "Visual Accessibility Enhancer",
  "version": "1.0",
  "permissions": ["storage", "activeTab", "scripting"],
  "background": {
    "service_worker": "background.js"
  },
  "action": {
    "default_popup": "popup/popup.html"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["contentScript.js"]
    }
  ]
}
```

---

## 10. Scalability Considerations

- Modular engine allows adding new impairments
- Plugin-like architecture for new filters
- Future: WebGL pipeline abstraction

---

## 11. Future System Extensions

- AI Vision Analyzer Service
- Developer Mode (Accessibility audit overlay)
- Cross-browser abstraction layer

---

## 12. Summary

This architecture ensures:
- Real-time performance
- High modularity
- Extensibility for future accessibility features
- Compliance with accessibility standards

---

