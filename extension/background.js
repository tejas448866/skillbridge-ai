// SkillBridge AI Exam Guard — background service worker (Manifest V3)
// Logs integrity events ONLY while an exam session is armed from the popup.
// Honest boundary: an extension can observe tab/focus/clipboard events in
// Chrome; it cannot lock the whole OS. High-stakes exams need ChromeOS kiosk.
let armed = false;

async function logEvent(type, detail) {
  if (!armed) return;
  const { events = [] } = await chrome.storage.local.get("events");
  events.push({ type, detail, time: new Date().toISOString() });
  await chrome.storage.local.set({ events });
  const tier = events.length <= 2 ? 1 : events.length <= 4 ? 2 : 3;
  chrome.action.setBadgeText({ text: String(events.length) });
  chrome.action.setBadgeBackgroundColor({ color: tier === 3 ? "#e11d48" : tier === 2 ? "#d97706" : "#0d9488" });
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.kind === "arm") { armed = true; chrome.storage.local.set({ events: [] }); sendResponse({ armed }); }
  if (msg.kind === "disarm") { armed = false; chrome.action.setBadgeText({ text: "" }); sendResponse({ armed }); }
  if (msg.kind === "event") { logEvent(msg.type, msg.detail); }
  if (msg.kind === "status") { sendResponse({ armed }); }
  return true;
});

chrome.tabs.onActivated.addListener(() => logEvent("Tab switch", "student switched tabs"));
chrome.windows.onFocusChanged.addListener((win) => {
  if (win === chrome.windows.WINDOW_ID_NONE) logEvent("Focus lost", "Chrome lost focus");
});
