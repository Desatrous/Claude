const DEFAULT_SELECTOR = 'button[data-action="refresh"], button.refresh-listing, button#refresh-listing';
const DEFAULT_TEXT_MATCH = "refresh";

function findByText(text) {
  const needle = text.trim().toLowerCase();
  if (!needle) return null;
  const candidates = document.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="submit"]');
  for (const el of candidates) {
    const label = (el.innerText || el.value || el.getAttribute("aria-label") || "").trim().toLowerCase();
    if (label && label.includes(needle)) return el;
  }
  return null;
}

async function clickRefresh() {
  const { selector = DEFAULT_SELECTOR, textMatch = DEFAULT_TEXT_MATCH } = await chrome.storage.sync.get(["selector", "textMatch"]);

  let target = null;
  if (selector) {
    try { target = document.querySelector(selector); } catch (e) { console.warn("Cornlet auto-refresh: bad selector", e); }
  }
  if (!target && textMatch) target = findByText(textMatch);

  if (!target) {
    console.warn("Cornlet auto-refresh: refresh button not found");
    return { ok: false, reason: "not-found" };
  }

  target.click();
  console.log("Cornlet auto-refresh: clicked", target);
  return { ok: true };
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "CLICK_REFRESH") {
    clickRefresh().then(sendResponse);
    return true;
  }
});
