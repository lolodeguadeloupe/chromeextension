// Shadowsocks Proxy Toggle - Popup Script

const toggleBtn = document.getElementById("toggleBtn");

// Update UI based on state
function updateUI(isEnabled) {
  toggleBtn.textContent = isEnabled ? "ON" : "OFF";
  toggleBtn.classList.toggle("on", isEnabled);
  toggleBtn.classList.toggle("off", !isEnabled);
}

// Get current state on popup open
chrome.runtime.sendMessage({ action: "getState" }, (isEnabled) => {
  updateUI(isEnabled);
});

// Handle toggle click
toggleBtn.addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "toggle" }, (newState) => {
    updateUI(newState);
  });
});
