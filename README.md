# 🌍 RTL Support for Claude

A Chrome extension that adds comprehensive Right-to-Left (RTL) text support to Claude.ai, with automatic detection and formatting for Persian, Arabic, and other RTL languages.

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Chrome](https://img.shields.io/badge/Chrome-Extension-red)

## ✨ Features

- **🔍 Auto-Detection**: Automatically detects Persian/Arabic text using Unicode character ranges
- **📝 Per-Paragraph Formatting**: Applies RTL styling individually to each paragraph, heading, and list item
- **🎯 Smart Input Handling**: Monitors input fields and applies RTL styling in real-time
- **🎨 Vazirmatn Font**: Uses the beautiful Vazirmatn font for optimal Persian/Arabic text rendering
- **🔘 Floating Toggle Button**: Quick on/off control button on the Claude.ai page
- **⚙️ Popup Settings**: Easy toggle for RTL and font settings
- **💾 Persistent State**: Saves your preferences using Chrome storage

## 🌐 Supported Languages

- 🇮🇷 **Persian (Farsi)**
- 🇸🇦 **Arabic**
- Other RTL languages using Unicode ranges U+0600-U+08FF and FB50-FEFF

## 📦 Installation

### From Source (Development)

1. Clone the repository:
   ```bash
   git clone https://github.com/xomrrod/claude-chat-rtl-support.git
   cd claude-chat-rtl-support
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable **"Developer mode"** (top right corner)

4. Click **"Load unpacked"** and select the project folder

5. The extension will appear in your Chrome toolbar

### From Chrome Web Store
Coming soon...

## 🚀 Usage

### Automatic RTL Application
Once installed, the extension automatically:
- Detects Persian/Arabic text in Claude's responses
- Applies right-to-left formatting
- Sets appropriate text direction and alignment
- Applies the Vazirmatn font for better readability

### Using the Toggle Button
- A **floating button** appears in the bottom-left corner of Claude.ai
- Click to toggle RTL support on/off
- Button shows **"RTL✓"** when enabled (green) and **"RTL"** when disabled (purple)

### Using the Popup Settings
1. Click the extension icon in your Chrome toolbar
2. Toggle **"فعالسازی RTL"** to enable/disable RTL support
3. Toggle **"استفاده از فونت Vazirmatn"** to enable/disable the Persian font
4. Status shows whether RTL is active and ready

## 🔧 Configuration

The extension uses the following storage keys in Chrome's local storage:
- `rtlEnabled` (boolean): Master RTL toggle (default: true)
- `fontEnabled` (boolean): Vazirmatn font toggle (default: true)

## 🛠️ Technical Details

### Files Structure
- `manifest.json` - Extension configuration
- `content.js` - Main RTL detection and formatting logic
- `popup.html` - Popup UI for settings
- `popup.js` - Popup functionality
- `rtl.css` - Styling for the toggle button

### How It Works

1. **Content Script Injection**: `content.js` runs on all `https://claude.ai/*` pages
2. **Character Detection**: Uses regex to detect Persian/Arabic Unicode ranges:
   - U+0600-U+06FF (Arabic)
   - U+0750-U+077F (Arabic Supplement)
   - U+08A0-U+08FF (Arabic Extended-A)
   - UFB50-UFDFF (Arabic Presentation Forms-A)
   - UFE70-UFEFF (Arabic Presentation Forms-B)
3. **DOM Targeting**: Targets `div.standard-markdown` elements (Claude's message containers)
4. **Per-Element Application**: Applies RTL to `<p>`, `<li>`, `<h1-6>`, and `<td>` elements individually
5. **Live Monitoring**: Uses MutationObserver to detect new messages and apply formatting
6. **Mutation Debouncing**: Pauses observer during processing to prevent redundant checks

### Key Functions

| Function | Purpose |
|----------|---------|
| `isRTLText(text)` | Detects if text contains RTL characters |
| `applyRTLToBlock(el)` | Applies RTL styling to a block and its children |
| `setRTL(el)` | Sets RTL direction, alignment, and font |
| `setLTR(el)` | Resets to LTR direction |
| `processAll()` | Processes all message blocks on page |
| `watchInputs()` | Monitors input fields for RTL content |
| `createButton()` | Creates the floating toggle button |

## 🎨 Styling Applied

When RTL is detected, the extension applies:
```css
direction: rtl;
text-align: right;
font-family: Vazirmatn, Tahoma, Arial, sans-serif;
line-height: 2;
```

## 🐛 Troubleshooting

### RTL Not Working
- Ensure the extension is enabled in `chrome://extensions/`
- Check that you're on `claude.ai` (not a different URL)
- Verify RTL is toggled ON in the popup or button
- Reload the page with F5 or Ctrl+R

### Text Not Displaying Correctly
- The Vazirmatn font loads from Google Fonts - check your internet connection
- Try toggling the font setting off and back on
- Clear Chrome cache: Settings → Privacy → Clear browsing data

### Button Not Appearing
- Refresh the Claude.ai page
- The button should appear in the bottom-left corner
- Check browser console (F12) for any errors

## 💡 Tips

- Use Persian/Arabic text naturally in your prompts - the extension handles detection automatically
- The extension respects your toggle preference across sessions
- Works with multi-language responses (detects RTL per-paragraph)

## 🔮 Future Enhancements

- [ ] Support for more RTL languages (Hebrew, Urdu, etc.)
- [ ] Customizable font options
- [ ] Line height and letter-spacing customization
- [ ] Support for other websites beyond Claude.ai
- [ ] Dark/Light theme sync with Claude
- [ ] Keyboard shortcuts

## 📝 License

MIT License © 2026

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📧 Support

If you encounter any issues, please open an issue on [GitHub](https://github.com/xomrrod/claude-chat-rtl-support/issues).

---

Made with ❤️ for RTL text support on Claude.ai