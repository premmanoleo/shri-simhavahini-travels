const test = require("node:test");
const assert = require("node:assert");
const { CATEGORIES, PLACES, TOURS } = require("../data/places.js");
const { LEG_IDS, LEGS } = require("../data/distances.js");
const { findPlace, legKm, roundTrip, oneWay, tourKm, newRef } = require("../route.js");
const { quotePdf } = require("../quote-pdf.js");

test("31 places, each complete, in a real category, with a leg distance", () => {
  assert.equal(PLACES.length, 31);
  assert.equal(new Set(PLACES.map((p) => p.id)).size, 31);
  for (const p of PLACES) {
    assert.ok(CATEGORIES.some((c) => c.id === p.cat), p.id);
    assert.equal(p.plan.length, p.days, p.id + " needs one plan line per day");
    for (const k of ["name", "about", "intro", "best", "tip"]) assert.ok(p[k], p.id + " " + k);
    assert.ok(LEG_IDS.includes(p.id));
  }
  LEGS.forEach((row, i) => assert.equal(row.length, i));
});
test("the places the owner asked for are present", () => {
  for (const n of ["Guruvayoor", "Kochi", "Kumbakonam", "Tanjore", "Mysore", "Tirupati", "Ooty", "Kotagiri", "Kodaikanal", "Alleppey", "Varkala", "Madikeri", "Tiruvannamalai", "Pondicherry", "Rameswaram", "Srirangam Temple", "Madurai Meenakshi Amman Temple", "Wayanad"]) assert.ok(findPlace(n), n);
});
test("other spellings are understood and unknown places are not guessed", () => {
  assert.equal(findPlace(" thanjavur "), "thanjavur");
  assert.equal(findPlace("Cochin"), "kochi");
  assert.equal(findPlace("Coorg"), "madikeri");
  assert.equal(findPlace("Kovai"), "cbe");
  assert.equal(findPlace("Paris"), null);
  assert.equal(roundTrip("Coimbatore", ["Paris"]), null);
});
test("round trip and multi-stop distances add up", () => {
  assert.deepEqual(roundTrip("Coimbatore", ["Ooty"]), { km: 180, days: 1 });
  const m = roundTrip("Coimbatore", ["Mysore", "Coorg"]);
  assert.equal(m.km, 200 + legKm("mysore", "madikeri") + 300);
  assert.equal(m.days, 4);
  assert.equal(legKm("ooty", "goa"), legKm("goa", "ooty"));
  assert.equal(oneWay("Coimbatore Airport", "Ooty").km, 90);
  assert.equal(roundTrip("Coimbatore", ["Coimbatore"]), null);
});
test("legs roughly obey the triangle rule", () => {
  for (const a of PLACES) for (const b of PLACES) if (a !== b) {
    const l = legKm(a.id, b.id);
    assert.ok(l > 0 && l <= a.km + b.km && l * 1.35 + 40 >= Math.abs(a.km - b.km), `${a.id}-${b.id} ${l}`);
  }
});
test("tours have one plan entry per day and a sensible distance", () => {
  for (const t of TOURS) { assert.equal(t.plan.length, t.days); assert.ok(tourKm(t) > 150 && tourKm(t) / t.days < 350, t.id + " " + tourKm(t)); }
});
test("reference and PDF are well formed", () => {
  assert.match(newRef(new Date(2026, 11, 5)), /^SST-261205-[A-Z2-9]{4}$/);
  const pdf = quotePdf({ ref: "SST-1", date: "5 Dec", rows: [["To", "Ooty (hills) ஊட்டி"]], lines: [{ label: "GST", detail: "5%", amount: 12345 }], total: 98765, tbc: true });
  assert.ok(pdf.startsWith("%PDF-1.4") && pdf.endsWith("%%EOF"));
  assert.ok(/^[\x00-\x7f]*$/.test(pdf));
  const len = Number(pdf.match(/Length (\d+)/)[1]);
  assert.equal(pdf.split("stream\n")[1].replace(/\nend$/, "").length, len);
  const xref = Number(pdf.match(/startxref\n(\d+)/)[1]);
  assert.equal(pdf.slice(xref, xref + 4), "xref");
});
