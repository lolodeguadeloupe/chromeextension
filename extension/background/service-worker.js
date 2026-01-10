// Shadowsocks Proxy Toggle - Service Worker
// Handles proxy configuration and state management

const PROXY_CONFIG = {
  mode: "fixed_servers",
  rules: {
    singleProxy: {
      scheme: "socks5",
      host: "localhost",
      port: 1080
    }
  }
};

// Enable proxy
function enableProxy() {
  return chrome.proxy.settings.set({
    value: PROXY_CONFIG,
    scope: "regular"
  });
}

// Disable proxy
function disableProxy() {
  return chrome.proxy.settings.clear({ scope: "regular" });
}

// Update badge to reflect current state
function updateBadge(isEnabled) {
  chrome.action.setBadgeText({ text: isEnabled ? "ON" : "OFF" });
  chrome.action.setBadgeBackgroundColor({
    color: isEnabled ? "#4CAF50" : "#9E9E9E"
  });
}

// Toggle proxy state
async function toggleProxy() {
  const { proxyEnabled } = await chrome.storage.local.get("proxyEnabled");
  const newState = !proxyEnabled;

  if (newState) {
    await enableProxy();
  } else {
    await disableProxy();
  }

  await chrome.storage.local.set({ proxyEnabled: newState });
  updateBadge(newState);

  return newState;
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "toggle") {
    toggleProxy().then(sendResponse);
    return true; // Keep channel open for async response
  }

  if (message.action === "getState") {
    chrome.storage.local.get("proxyEnabled").then(({ proxyEnabled }) => {
      sendResponse(proxyEnabled || false);
    });
    return true;
  }
});

// Restore state on startup
chrome.runtime.onStartup.addListener(async () => {
  const { proxyEnabled } = await chrome.storage.local.get("proxyEnabled");
  if (proxyEnabled) {
    await enableProxy();
  }
  updateBadge(proxyEnabled || false);
});

// Initialize on install
chrome.runtime.onInstalled.addListener(async () => {
  const { proxyEnabled } = await chrome.storage.local.get("proxyEnabled");
  updateBadge(proxyEnabled || false);
  if (proxyEnabled) {
    await enableProxy();
  }
});
