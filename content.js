// RTL Support for Claude.ai - v6 (per-paragraph detection, low threshold)

const RTL_CHARS = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
let rtlEnabled = true;
let observerPaused = false;

function log(...args) {
  console.log('%c[RTL-EXT]', 'background:#059669;color:white;padding:2px 6px;border-radius:4px', ...args);
}

// If text has ANY Persian/Arabic words → treat as RTL
function isRTLText(text) {
  if (!text || text.trim().length < 2) return false;
  return RTL_CHARS.test(text);
}

function applyRTLToBlock(el) {
  // Apply RTL to each <p>, <li>, <h1-6> inside the block individually
  const children = el.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, td');
  if (children.length === 0) {
    // No children — apply to block itself
    if (isRTLText(el.innerText || el.textContent)) {
      setRTL(el);
    }
    return;
  }
  children.forEach(child => {
    const text = child.innerText || child.textContent || '';
    if (isRTLText(text)) {
      setRTL(child);
    } else {
      setLTR(child);
    }
  });
}

function setRTL(el) {
  el.style.setProperty('direction', 'rtl', 'important');
  el.style.setProperty('text-align', 'right', 'important');
  el.style.setProperty('font-family', 'Vazirmatn, Tahoma, Arial, sans-serif', 'important');
  el.style.setProperty('line-height', '2', 'important');
}

function setLTR(el) {
  el.style.setProperty('direction', 'ltr', 'important');
  el.style.setProperty('text-align', 'left', 'important');
}

function processAll() {
  if (!rtlEnabled) return;
  observerPaused = true;
  const blocks = document.querySelectorAll('div.standard-markdown');
  log(`processAll — ${blocks.length} blocks`);
  blocks.forEach(applyRTLToBlock);
  setTimeout(() => { observerPaused = false; }, 200);
}

function resetAll() {
  observerPaused = true;
  document.querySelectorAll('div.standard-markdown p, div.standard-markdown li, div.standard-markdown h1, div.standard-markdown h2, div.standard-markdown h3').forEach(el => {
    el.style.removeProperty('direction');
    el.style.removeProperty('text-align');
    el.style.removeProperty('font-family');
    el.style.removeProperty('line-height');
  });
  setTimeout(() => { observerPaused = false; }, 200);
}

function watchInputs() {
  document.querySelectorAll('div[contenteditable="true"], textarea').forEach(input => {
    if (input.dataset.rtlWatched) return;
    input.dataset.rtlWatched = '1';
    input.addEventListener('input', () => {
      const text = input.innerText || input.value || '';
      if (isRTLText(text)) {
        input.style.setProperty('direction', 'rtl', 'important');
        input.style.setProperty('text-align', 'right', 'important');
        input.style.setProperty('font-family', 'Vazirmatn, Tahoma, Arial, sans-serif', 'important');
      } else {
        input.style.setProperty('direction', 'ltr', 'important');
        input.style.setProperty('text-align', 'left', 'important');
      }
    });
  });
}

function updateButton(btn) {
  btn.style.background = rtlEnabled ? '#059669' : '#7c3aed';
  btn.textContent = rtlEnabled ? 'RTL✓' : 'RTL';
}

function createButton() {
  if (document.getElementById('rtl-toggle-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'rtl-toggle-btn';
  btn.title = 'روشن/خاموش RTL';
  Object.assign(btn.style, {
    position: 'fixed', bottom: '24px', left: '24px',
    zIndex: '2147483647', width: '48px', height: '48px',
    borderRadius: '50%', border: 'none', cursor: 'pointer',
    fontSize: '11px', fontWeight: '700',
    fontFamily: 'Vazirmatn, Tahoma, sans-serif',
    boxShadow: '0 4px 16px rgba(0,0,0,0.25)', color: 'white',
  });
  updateButton(btn);
  btn.addEventListener('click', () => {
    rtlEnabled = !rtlEnabled;
    chrome.storage.local.set({ rtlEnabled });
    log(`Toggle — rtlEnabled=${rtlEnabled}`);
    updateButton(btn);
    rtlEnabled ? processAll() : resetAll();
  });
  document.body.appendChild(btn);
}

let timer = null;
new MutationObserver((mutations) => {
  if (observerPaused) return;
  const hasNewNodes = mutations.some(m => m.addedNodes.length > 0 && m.type === 'childList');
  if (!hasNewNodes) return;
  clearTimeout(timer);
  timer = setTimeout(() => { processAll(); watchInputs(); }, 400);
}).observe(document.body, { childList: true, subtree: true });

chrome.storage.local.get(['rtlEnabled'], (r) => {
  rtlEnabled = r.rtlEnabled === undefined ? true : r.rtlEnabled;
  log(`Init — rtlEnabled=${rtlEnabled}`);
  chrome.storage.local.set({ rtlEnabled });
  createButton();
  watchInputs();
  if (rtlEnabled) processAll();
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'SET_RTL') {
    rtlEnabled = msg.value;
    const btn = document.getElementById('rtl-toggle-btn');
    if (btn) updateButton(btn);
    rtlEnabled ? processAll() : resetAll();
  }
});

let lastUrl = location.href;
new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    setTimeout(() => { processAll(); watchInputs(); }, 1200);
  }
}).observe(document, { subtree: true, childList: true });
