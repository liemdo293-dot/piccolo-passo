// Check script: syntax check of the page script plus small tests of grading and backup parsing.
// Usage: node tests/check.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const os = require("os");
const cp = require("child_process");
const assert = require("assert");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];

// 1) syntax check of the extracted script
const tmp = path.join(os.tmpdir(), "piccolo-extracted.js");
fs.writeFileSync(tmp, js);
const r = cp.spawnSync(process.execPath, ["--check", tmp], { encoding: "utf8" });
assert.strictEqual(r.status, 0, r.stderr);
console.log("node --check: OK");

// 2) load the pure block and the backup helpers (no DOM) into a sandbox
const a = js.indexOf("PURE START"), b = js.indexOf("PURE END");
const pure = js.slice(js.indexOf("*/", a) + 2, js.lastIndexOf("/*", b));
const backupStart = js.indexOf("function backupFilename");
const backupEnd = js.indexOf("function downloadBackup");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(pure + js.slice(backupStart, backupEnd) +
  "\nthis.api = { gradeTyped, backupFilename, parseBackup, defaultState };", ctx);
const A = ctx.api;

// 3) grading: exact, near (missing accent) and wrong
assert.deepStrictEqual(JSON.parse(JSON.stringify(A.gradeTyped("grazie", "grazie", []))), { ok: true, note: "" });
const near = A.gradeTyped("si", "sì", []);
assert.strictEqual(near.ok, true); assert.ok(near.note.startsWith("Achte auf"));
assert.strictEqual(A.gradeTyped("ciao ciao", "grazie", []).ok, false);
console.log("gradeTyped: 3 examples OK (exact, near, wrong)");

// 4) backup helpers
assert.strictEqual(A.backupFilename(new Date(2026, 10, 5)), "piccolo-passo-backup-2026-11-05.json");
assert.strictEqual(A.parseBackup("not json").ok, false);
assert.strictEqual(A.parseBackup('{"app":"other"}').ok, false);
assert.strictEqual(A.parseBackup('{"app":"piccolo-passo","state":{"xp":"x"}}').ok, false);
const good = A.parseBackup(JSON.stringify({ app: "piccolo-passo", version: 1, state: Object.assign(A.defaultState(), { xp: 42 }) }));
assert.ok(good.ok && good.state.xp === 42);
console.log("backup helpers: OK");
