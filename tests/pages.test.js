/* Checks the built pages: run "node build.js" first. */
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const files = ["", "taxi", "ta"].flatMap((d) => fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith(".html")).map((f) => path.join(d, f)));
const html = Object.fromEntries(files.map((f) => [f, fs.readFileSync(path.join(root, f), "utf8")]));

test("every internal link, picture and section exists", () => {
  const missing = [];
  for (const [f, h] of Object.entries(html)) for (const [, u] of h.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|tel:|data:)/.test(u)) continue;
    const [p, hash] = u.split("#");
    const t = p.split("?")[0] ? path.join(path.dirname(f), p.split("?")[0]) : f;
    if (!fs.existsSync(path.join(root, t))) missing.push(`${f}: ${u}`);
    else if (hash && html[t] && !html[t].includes(`id="${hash}"`)) missing.push(`${f}: ${u}`);
  }
  assert.deepEqual(missing, []);
});
test("each page has one h1, its own title and description, and valid structured data", () => {
  const titles = new Set();
  for (const [f, h] of Object.entries(html)) {
    assert.equal(h.match(/<h1/g)?.length, 1, f);
    const t = h.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(t), t); titles.add(t);
    assert.ok(/name="description" content="[^"]{40,}/.test(h), f);
    assert.ok(!/undefined|NaN|\[object/.test(h), f);
    for (const [, j] of h.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(j);
  }
});
test("no sample reviews or unconfirmed statistics", () => {
  for (const h of Object.values(html)) assert.ok(!/Sample customer|5,000\+|15\+/.test(h));
});
