// Content script: reports clipboard / context-menu / fullscreen events
// to the background worker, which only records them while an exam is armed.
function send(type, detail) {
  try { chrome.runtime.sendMessage({ kind: "event", type, detail }); } catch (e) { /* extension reloaded */ }
}
["copy", "paste", "cut"].forEach((ev) =>
  document.addEventListener(ev, () => send("Clipboard", ev + " attempt on " + location.hostname), true));
document.addEventListener("contextmenu", () => send("Right-click", "context menu on " + location.hostname), true);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) send("Fullscreen exit", "left fullscreen on " + location.hostname);
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) send("Tab hidden", location.hostname + " hidden");
});
