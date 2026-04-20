const ALARM_NAME = "cornlet-refresh";
const INTERVAL_MINUTES = 15;

async function ensureAlarm() {
  const existing = await chrome.alarms.get(ALARM_NAME);
  if (!existing) {
    chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: INTERVAL_MINUTES,
      periodInMinutes: INTERVAL_MINUTES
    });
  }
}

chrome.runtime.onInstalled.addListener(ensureAlarm);
chrome.runtime.onStartup.addListener(ensureAlarm);

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== ALARM_NAME) return;
  const { enabled = true } = await chrome.storage.sync.get(["enabled"]);
  if (!enabled) return;

  const tabs = await chrome.tabs.query({ url: ["https://cornlet.com/*", "https://*.cornlet.com/*"] });
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: "CLICK_REFRESH" });
    } catch (err) {
      console.warn("Cornlet auto-refresh: could not reach tab", tab.id, err);
    }
  }
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "RUN_NOW") {
    chrome.tabs.query({ url: ["https://cornlet.com/*", "https://*.cornlet.com/*"] }).then(async (tabs) => {
      for (const tab of tabs) {
        try { await chrome.tabs.sendMessage(tab.id, { type: "CLICK_REFRESH" }); } catch {}
      }
      sendResponse({ ok: true, count: tabs.length });
    });
    return true;
  }
});
