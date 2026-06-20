const rtlToggle = document.getElementById('rtlToggle');
const fontToggle = document.getElementById('fontToggle');
const statusText = document.getElementById('statusText');

chrome.storage.local.get(['rtlEnabled', 'fontEnabled'], (result) => {
  const rtlOn = result.rtlEnabled !== false;
  const fontOn = result.fontEnabled !== false;

  rtlToggle.checked = rtlOn;
  fontToggle.checked = fontOn;
  updateStatus(rtlOn);
});

rtlToggle.addEventListener('change', () => {
  const val = rtlToggle.checked;
  chrome.storage.local.set({ rtlEnabled: val });
  updateStatus(val);

  // Notify content script
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { type: 'SET_RTL', value: val });
    }
  });
});

fontToggle.addEventListener('change', () => {
  const val = fontToggle.checked;
  chrome.storage.local.set({ fontEnabled: val });
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { type: 'SET_FONT', value: val });
    }
  });
});

function updateStatus(on) {
  statusText.textContent = on
    ? '✅ فعال — متن فارسی راست‌چین می‌شود'
    : '⏸ غیرفعال — کلیک کنید تا روشن شود';
  statusText.className = 'status' + (on ? ' on' : '');
}
