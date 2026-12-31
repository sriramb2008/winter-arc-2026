(function () {
  "use strict";
  const KEY = "study-session-log-v1";
  const form = document.getElementById("session-form");
  const subject = document.getElementById("subject");
  const date = document.getElementById("date");
  const minutes = document.getElementById("minutes");
  const history = document.getElementById("history");
  const notice = document.getElementById("notice");
  const undo = document.getElementById("undo");
  let entries = [];
  let removed = null;
  let storageAvailable = true;

  function today() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  }
  function valid(entry) {
    return entry && typeof entry.subject === "string" && entry.subject.trim().length > 0 &&
      entry.subject.length <= 60 && typeof entry.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && !Number.isNaN(Date.parse(entry.date)) &&
      Number.isInteger(entry.minutes) && entry.minutes >= 1 && entry.minutes <= 1440;
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
    }
  }
  function message(text) {
    notice.textContent = text + (storageAvailable ? "" : " Browser storage is unavailable; entries will last only on this page.");
  }
  function formatDate(value) {
    return new Date(value + "T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }
  function render() {
    const total = entries.reduce((sum, entry) => sum + entry.minutes, 0);
    document.getElementById("total").textContent = String(total);
    document.getElementById("count").textContent = String(entries.length);
    document.getElementById("average").textContent = (entries.length ? Math.round(total / entries.length) : 0) + " min";
    document.getElementById("entry-label").textContent = entries.length + (entries.length === 1 ? " entry" : " entries");
    document.getElementById("empty").hidden = entries.length > 0;
    history.replaceChildren();
    entries.forEach(function (entry, index) {
      const li = document.createElement("li");
      const details = document.createElement("div");
      const name = document.createElement("span");
      const meta = document.createElement("span");
      name.className = "entry-name";
      name.textContent = entry.subject;
      meta.className = "entry-meta";
      meta.textContent = formatDate(entry.date);
      details.append(name, meta);
      const actions = document.createElement("div");
      actions.className = "entry-actions";
      const duration = document.createElement("span");
      duration.className = "entry-minutes";
      duration.textContent = entry.minutes + " min";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + entry.subject + " session");
      remove.addEventListener("click", function () {
        removed = { entry: entries.splice(index, 1)[0], index: index };
        save(); render(); undo.hidden = false; message("Session removed.");
      });
      actions.append(duration, remove);
      li.append(details, actions);
      history.append(li);
    });
  }
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(stored)) entries = stored.filter(valid);
  } catch (error) {
    storageAvailable = false;
  }
  date.value = today();
  date.max = today();
  if (!storageAvailable) message("Could not read saved sessions.");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const entry = { subject: subject.value.trim(), date: date.value, minutes: Number(minutes.value) };
    if (!valid(entry) || entry.date > today()) {
      message("Enter a subject, a date up to today and 1–1440 whole minutes.");
      return;
    }
    entries.unshift(entry);
    save(); render();
    subject.value = "";
    minutes.value = "";
    removed = null;
    undo.hidden = true;
    message("Session added.");
    subject.focus();
  });
  undo.addEventListener("click", function () {
    if (!removed) return;
    entries.splice(removed.index, 0, removed.entry);
    removed = null;
    save(); render(); undo.hidden = true; message("Session restored.");
  });
  render();
}());
