const els = {
  enabled: document.getElementById("enabled"),
  selector: document.getElementById("selector"),
  textMatch: document.getElementById("textMatch"),
  save: document.getElementById("save"),
  runNow: document.getElementById("runNow"),
  status: document.getElementById("status")
};

function flash(msg, ok = true) {
  els.status.textContent = msg;
  els.status.style.color = ok ? "#0a7d27" : "#b00020";
  setTimeout(() => { els.status.textContent = ""; }, 2500);
}

async function load() {
  const { enabled = true, selector = "", textMatch = "refresh" } =
    await chrome.storage.sync.get(["enabled", "selector", "textMatch"]);
  els.enabled.checked = enabled;
  els.selector.value = selector;
  els.textMatch.value = textMatch;
}

els.save.addEventListener("click", async () => {
  await chrome.storage.sync.set({
    enabled: els.enabled.checked,
    selector: els.selector.value.trim(),
    textMatch: els.textMatch.value.trim()
  });
  flash("Saved.");
});

els.runNow.addEventListener("click", async () => {
  const res = await chrome.runtime.sendMessage({ type: "RUN_NOW" });
  if (res?.ok) flash(`Sent click to ${res.count} tab(s).`);
  else flash("Failed to run.", false);
});

load();
