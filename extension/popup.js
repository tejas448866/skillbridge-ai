async function refresh() {
  const { events = [] } = await chrome.storage.local.get("events");
  document.getElementById("events").innerHTML = events.length
    ? events.map((e) => `<div><b>${new Date(e.time).toLocaleTimeString()}</b> · ${e.type} — ${e.detail}</div>`).join("")
    : "<div>No integrity events logged.</div>";
}
document.getElementById("arm").onclick = async () => {
  await chrome.runtime.sendMessage({ kind: "arm" });
  document.getElementById("state").textContent = "ON — exam armed";
  refresh();
};
document.getElementById("disarm").onclick = async () => {
  await chrome.runtime.sendMessage({ kind: "disarm" });
  document.getElementById("state").textContent = "off";
  refresh();
};
refresh();
