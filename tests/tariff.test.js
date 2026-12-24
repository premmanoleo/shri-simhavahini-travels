const test = require("node:test");
const assert = require("node:assert");
const { quote, bestOutstation } = require("../tariff.js");
const total = (o) => quote(o).total;

test("matches the three totals shown on the draft site (900 km, 3 days)", () => {
  const t = { pkg: "out100", km: 900, days: 3 };
  assert.equal(total({ ...t, vehicle: "sedan" }), 16695);
  assert.equal(total({ ...t, vehicle: "mpv" }), 21735);
  assert.equal(total({ ...t, vehicle: "suv" }), 26460);
});
test("local package charges only km and hours over the limit", () => {
  assert.equal(total({ pkg: "half", vehicle: "sedan", km: 30, gst: false }), 1400);
  assert.equal(total({ pkg: "half", vehicle: "sedan", km: 50, hours: 2, gst: false }), 1400 + 130 + 600);
});
test("one-way is per km plus waiting", () => {
  assert.equal(total({ pkg: "oneway", vehicle: "suv", km: 100, hours: 1, gst: false }), 2200);
});
test("missing rates are on request", () => {
  assert.equal(quote({ pkg: "multi", vehicle: "sedan", km: 60 }), null);
});
test("picks the cheaper outstation package", () => {
  const b = bestOutstation("mpv", 900, 3);
  assert.equal(b.pkg, "out300");
  assert.equal(b.q.total, 15435);
});
test("every hire package has a rate for every vehicle, and fillers are flagged", () => {
  const { PACKAGES, VEHICLES } = require("../tariff.js");
  for (const [id, p] of Object.entries(PACKAGES)) if (p.type !== "custom")
    for (const v of Object.keys(VEHICLES)) assert.ok(quote({ pkg: id, vehicle: v, km: 500, days: 2 }).total > 0, id + " " + v);
  assert.equal(quote({ pkg: "city", vehicle: "sedan", km: 60 }).tbc, true);
  assert.equal(quote({ pkg: "full", vehicle: "sedan", km: 60 }).tbc, false);
});
