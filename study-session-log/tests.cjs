const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(__dirname + "/app.js", "utf8");

function start(storage = new Map(), blocked = false) {
  class Element {
    constructor() { this.value = ""; this.textContent = ""; this.children = []; this.listeners = {}; this.hidden = false; }
    addEventListener(type, fn) { this.listeners[type] = fn; }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; }
    setAttribute() {}
    focus() {}
    fire(type) { this.listeners[type]({ preventDefault() {} }); }
  }
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new Element());
      return elements.get(id);
    },
    createElement() { return new Element(); }
  };
  const localStorage = {
    getItem(key) { if (blocked) throw Error("Unavailable"); return storage.get(key) || null; },
    setItem(key, value) { if (blocked) throw Error("Unavailable"); storage.set(key, value); }
  };
  vm.runInNewContext(source, { document, localStorage, Date, Number, JSON });
  return { get: id => document.getElementById(id), storage };
}

test("sessions persist and can be removed and restored", () => {
  const app = start();
  app.get("subject").value = "Math";
  app.get("minutes").value = "30";
  app.get("session-form").fire("submit");
  assert.equal(app.get("total").textContent, "30");
  assert.equal(app.get("count").textContent, "1");
  const reloaded = start(app.storage);
  assert.equal(reloaded.get("count").textContent, "1");
  reloaded.get("history").children[0].children[1].children[1].fire("click");
  assert.equal(reloaded.get("count").textContent, "0");
  reloaded.get("undo").fire("click");
  assert.equal(reloaded.get("count").textContent, "1");
  assert.equal(start(app.storage).get("total").textContent, "30");
});

test("invalid entries are rejected", () => {
  const app = start();
  app.get("subject").value = "Math";
  app.get("minutes").value = "0";
  app.get("session-form").fire("submit");
  assert.equal(app.get("count").textContent, "0");
  assert.match(app.get("notice").textContent, /Enter a subject/);
});

test("unavailable storage still permits a page session", () => {
  const app = start(new Map(), true);
  assert.match(app.get("notice").textContent, /unavailable/);
  app.get("subject").value = "Physics";
  app.get("minutes").value = "20";
  app.get("session-form").fire("submit");
  assert.equal(app.get("count").textContent, "1");
  assert.match(app.get("notice").textContent, /unavailable/);
});
