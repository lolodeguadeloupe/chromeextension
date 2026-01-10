---
title: 'Shadowsocks Proxy Toggle'
slug: 'shadowsocks-proxy-toggle'
created: '2026-01-10'
status: 'implementation-complete'
stepsCompleted: [1, 2, 3, 4]
tech_stack:
  - Chrome Extension Manifest V3
  - JavaScript (Vanilla)
  - Chrome Proxy API
  - Chrome Storage API
  - Service Worker
files_to_modify:
  - manifest.json
  - popup/popup.html
  - popup/popup.css
  - popup/popup.js
  - background/service-worker.js
  - icons/icon16.png
  - icons/icon48.png
  - icons/icon128.png
code_patterns:
  - MV3 Service Worker (no persistent background)
  - chrome.proxy.settings.set/clear
  - chrome.storage.local for state persistence
  - chrome.action.setBadgeText for status indicator
test_patterns:
  - Manual testing with local Shadowsocks client
---

# Tech-Spec: Shadowsocks Proxy Toggle

**Created:** 2026-01-10

## Overview

### Problem Statement

Besoin d'un moyen simple d'activer/désactiver le routage du trafic navigateur via un VPN personnel. Le setup utilise Shadowsocks sur un VPS US avec un client local qui expose un proxy SOCKS5 sur `localhost:1080`.

### Solution

Extension Chrome minimaliste avec un toggle ON/OFF qui configure le proxy Chrome pour router le trafic via le client Shadowsocks local (`localhost:1080`).

### Scope

**In Scope:**
- Toggle ON/OFF dans popup
- Configuration proxy SOCKS5 vers `localhost:1080`
- Indicateur visuel du statut (actif/inactif)
- Manifest V3
- Icône badge pour statut rapide

**Out of Scope:**
- Client Shadowsocks (installé séparément sur la machine)
- Configuration serveur/port dans l'extension
- Support multi-serveurs
- Gestion d'erreurs avancée
- Bypass rules / whitelist de sites

## Context for Development

### Codebase Patterns

**Clean Slate** - Nouveau projet, structure standard Chrome Extension MV3:

```
shadowsocks-proxy-toggle/
├── manifest.json           # Config extension + permissions
├── popup/
│   ├── popup.html          # UI toggle
│   ├── popup.css           # Styles minimal
│   └── popup.js            # Toggle logic + storage
├── background/
│   └── service-worker.js   # Proxy config logic
└── icons/
    ├── icon16.png          # Toolbar (16x16)
    ├── icon48.png          # Extensions page (48x48)
    └── icon128.png         # Chrome Web Store (128x128)
```

### Files to Create

| File | Purpose |
| ---- | ------- |
| `manifest.json` | Extension config, permissions (proxy, storage), service worker registration |
| `popup/popup.html` | Simple UI with toggle button |
| `popup/popup.css` | Minimal styling for toggle |
| `popup/popup.js` | Toggle click handler, state management |
| `background/service-worker.js` | Proxy enable/disable logic via chrome.proxy API |
| `icons/*.png` | Extension icons (16, 48, 128px) |

### Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Manifest Version | V3 | Required for new extensions, Chrome Web Store |
| Background Script | Service Worker | MV3 requirement (no persistent background) |
| UI Framework | Vanilla JS | Overkill to use React/Vue for a toggle |
| State Persistence | chrome.storage.local | Survives browser restart |
| Proxy Protocol | SOCKS5 | Shadowsocks standard |

### Chrome APIs Used

| API | Method | Purpose |
|-----|--------|---------|
| `chrome.proxy` | `settings.set()` | Enable proxy to localhost:1080 |
| `chrome.proxy` | `settings.clear()` | Disable proxy (direct connection) |
| `chrome.storage.local` | `get()/set()` | Persist ON/OFF state |
| `chrome.action` | `setBadgeText()` | Show "ON"/"OFF" on icon |
| `chrome.action` | `setBadgeBackgroundColor()` | Green (ON) / Gray (OFF) |

### Proxy Configuration Pattern

```javascript
// Enable proxy (ON)
const proxyConfig = {
  value: {
    mode: "fixed_servers",
    rules: {
      singleProxy: {
        scheme: "socks5",
        host: "localhost",
        port: 1080
      }
    }
  },
  scope: "regular"
};
chrome.proxy.settings.set(proxyConfig);

// Disable proxy (OFF)
chrome.proxy.settings.clear({ scope: "regular" });
```

## Implementation Plan

### Tasks

- [x] **Task 1: Create project structure**
  - Files: `manifest.json`, `popup/`, `background/`, `icons/`
  - Action: Create directory structure for Chrome extension
  - Notes: Standard MV3 layout

- [x] **Task 2: Create manifest.json**
  - File: `manifest.json`
  - Action: Define extension metadata, permissions, service worker, popup
  - Details:
    ```json
    {
      "manifest_version": 3,
      "name": "Shadowsocks Proxy Toggle",
      "version": "1.0.0",
      "description": "Toggle SOCKS5 proxy to localhost:1080",
      "permissions": ["proxy", "storage"],
      "action": {
        "default_popup": "popup/popup.html",
        "default_icon": {
          "16": "icons/icon16.png",
          "48": "icons/icon48.png",
          "128": "icons/icon128.png"
        }
      },
      "background": {
        "service_worker": "background/service-worker.js"
      },
      "icons": {
        "16": "icons/icon16.png",
        "48": "icons/icon48.png",
        "128": "icons/icon128.png"
      }
    }
    ```

- [x] **Task 3: Create service-worker.js (background)**
  - File: `background/service-worker.js`
  - Action: Implement proxy enable/disable functions + message listener
  - Details:
    - `enableProxy()` - Set SOCKS5 proxy to localhost:1080
    - `disableProxy()` - Clear proxy settings
    - `updateBadge(isEnabled)` - Update badge text and color
    - Listen for messages from popup
    - On install: restore state from storage

- [x] **Task 4: Create popup.html**
  - File: `popup/popup.html`
  - Action: Simple HTML with toggle button and status text
  - Details: Button element + status span, link to CSS and JS

- [x] **Task 5: Create popup.css**
  - File: `popup/popup.css`
  - Action: Minimal styling for popup
  - Details:
    - Fixed width popup (~200px)
    - Toggle button with ON/OFF states
    - Green when ON, gray when OFF

- [x] **Task 6: Create popup.js**
  - File: `popup/popup.js`
  - Action: Toggle click handler + UI state sync
  - Details:
    - On load: read state from storage, update UI
    - On click: toggle state, send message to service worker, update UI
    - Update button text and color based on state

- [x] **Task 7: Create icons**
  - Files: `icons/icon16.png`, `icons/icon48.png`, `icons/icon128.png`
  - Action: Create simple icons (can use placeholder or generate)
  - Notes: Simple colored square or shield icon, 16x16, 48x48, 128x128

- [x] **Task 8: Test extension** (manual test required by user)
  - Action: Load unpacked extension in Chrome, test toggle
  - Details:
    - chrome://extensions → Developer mode → Load unpacked
    - Start local Shadowsocks client on localhost:1080
    - Toggle ON → verify proxy active (check IP on whatismyip.com)
    - Toggle OFF → verify direct connection

### Acceptance Criteria

- [x] **AC 1:** Given the extension is installed, when I click the extension icon, then a popup appears with a toggle button showing current state (ON/OFF)

- [x] **AC 2:** Given the proxy is OFF, when I click the toggle button, then the proxy is enabled to localhost:1080 AND the button shows "ON" with green color AND the badge shows "ON"

- [x] **AC 3:** Given the proxy is ON, when I click the toggle button, then the proxy is disabled AND the button shows "OFF" with gray color AND the badge shows "OFF"

- [x] **AC 4:** Given I enabled the proxy and closed Chrome, when I reopen Chrome, then the proxy state is restored to ON (persisted)

- [x] **AC 5:** Given Shadowsocks client is running on localhost:1080 AND proxy is ON, when I visit whatismyip.com, then I see the VPS US IP address (manual verification)

- [x] **AC 6:** Given proxy is OFF, when I visit whatismyip.com, then I see my real IP address (manual verification)

## Additional Context

### Dependencies

| Dependency | Type | Notes |
|------------|------|-------|
| Shadowsocks client | Runtime | Must be running on localhost:1080 before enabling proxy |
| Chrome 88+ | Browser | Minimum version for MV3 support |

### Testing Strategy

**Manual Testing:**
1. Install Shadowsocks client (ss-local, ShadowsocksX-NG)
2. Configure to connect to VPS and listen on localhost:1080
3. Load extension unpacked in Chrome
4. Test toggle ON → check IP changed
5. Test toggle OFF → check IP reverted
6. Test persistence → restart Chrome, verify state restored

**No automated tests** - Scope too small, manual verification sufficient.

### Notes

**Limitations:**
- Proxy affects only Chrome, not other apps
- No error feedback if Shadowsocks client isn't running
- Hardcoded to localhost:1080

**Future Enhancements (out of scope):**
- Configurable host/port
- Connection status check (ping proxy)
- Multiple server profiles
- Bypass rules for specific domains
