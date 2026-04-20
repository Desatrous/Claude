# Cornlet Auto-Refresh

A Google Chrome extension that clicks the refresh button on your cornlet.com
listing every 15 minutes.

## Install (unpacked)

1. Open `chrome://extensions` in Chrome.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `extension/` folder in this repo.
4. Pin the extension so its icon is visible in the toolbar.

## Use

1. Open your listing page on cornlet.com in a normal tab and keep it open.
2. Click the extension icon.
3. Leave **Enabled** checked.
4. Configure how to find the refresh button (either is enough):
   - **CSS selector**: on cornlet.com, right-click the refresh button →
     *Inspect*, then use the element's id or class, e.g. `button#refresh` or
     `button.refresh-listing`.
   - **Text match**: a substring of the button's visible text, e.g. `refresh`.
5. Click **Save**. Use **Run now** to test immediately.

The extension uses `chrome.alarms` to fire every 15 minutes. The click only
happens while a cornlet.com tab is open; Chrome itself does not need to be in
the foreground, but the tab must exist.

## Files

- `extension/manifest.json` — Manifest V3 config.
- `extension/background.js` — service worker; schedules the 15-minute alarm
  and messages cornlet tabs.
- `extension/content.js` — runs on cornlet.com; finds and clicks the button.
- `extension/popup.html` / `popup.js` — toolbar popup for settings.
