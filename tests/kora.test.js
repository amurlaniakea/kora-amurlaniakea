import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("LICENSE declares AGPL-3.0-or-later and Pedro Sordo Martínez", () => {
  const lic = fs.readFileSync("LICENSE", "utf8");
  assert.match(lic, /AGPL-3\.0-or-later/);
  assert.match(lic, /Pedro Sordo Martínez/);
});

test("index.html supports ES/EN/FR and repos_reales.json exists", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /data-lang="es"/);
  assert.match(html, /data-lang="en"/);
  assert.match(html, /data-lang="fr"/);
  const repos = JSON.parse(fs.readFileSync("repos_reales.json", "utf8"));
  assert.ok(Array.isArray(repos) && repos.length >= 60);
});
