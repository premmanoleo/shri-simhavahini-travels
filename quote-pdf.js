/* Makes a one-page A4 quotation as a real PDF, with no outside library.
   PDF's built-in Helvetica has no rupee sign, so amounts are written as "Rs". */
(function (root) {
const W = 595, H = 842;
/* Widths for the characters used in amounts, so they line up on the right. */
const wide = { " ": 278, ",": 278, ".": 278, R: 722, s: 500 };
const amountWidth = (s, size, bold) => [...s].reduce((n, c) => n + (wide[c] ? (bold && c === "s" ? 556 : wide[c]) : 556), 0) * size / 1000;
const safe = (s) => String(s).replace(/₹/g, "Rs ").replace(/[–—]/g, "-").replace(/×/g, "x").replace(/✱/g, "*").replace(/[^\x20-\x7e]/g, "?").replace(/([\\()])/g, "\\$1");
const money = (n) => "Rs " + n.toLocaleString("en-IN");
function wrap(text, max) {
  const out = [""];
  for (const w of String(text).split(/\s+/)) {
    const last = out[out.length - 1];
    if ((last + " " + w).trim().length > max && last) out.push(w); else out[out.length - 1] = (last + " " + w).trim();
  }
  return out;
}
/* q: { ref, date, rows: [[label, value]], lines: [{label, detail, amount}], total, tbc } */
function quotePdf(q) {
  const ops = [];
  const text = (x, y, s, size = 10.5, bold = false, rgb = ".125 .165 .153") => ops.push(`BT /${bold ? "B" : "F"} ${size} Tf ${rgb} rg ${x} ${H - y} Td (${safe(s)}) Tj ET`);
  const right = (x, y, s, size = 10.5, bold = false, rgb) => text((x - amountWidth(s, size, bold)).toFixed(1), y, s, size, bold, rgb);
  const box = (x, y, w, h, rgb) => ops.push(`${rgb} rg ${x} ${H - y - h} ${w} ${h} re f`);
  const green = ".071 .216 .165", gold = ".788 .643 .361";
  box(0, 0, W, 96, green); box(0, 96, W, 3, gold);
  text(48, 46, "Shri Simhavahini Travels", 22, true, "1 1 1");
  text(48, 68, "Making Every Mile a Beautiful Memory", 11, false, gold);
  text(400, 46, "FARE ESTIMATE", 13, true, gold);
  text(400, 66, q.ref, 10.5, false, "1 1 1");
  let y = 132;
  text(48, y, `Prepared on ${q.date}`, 10, false, ".35 .38 .37"); y += 28;
  for (const [k, v] of q.rows) {
    text(48, y, k, 10.5, true);
    for (const l of wrap(v, 68)) { text(170, y, l); y += 16; }
    y += 5;
  }
  y += 12; box(48, y, W - 96, 26, green); text(60, y + 17, "Fare details", 11, true, "1 1 1"); right(W - 60, y + 17, "Rs", 11, true, "1 1 1"); y += 48;
  for (const l of q.lines) {
    text(60, y, l.label + (l.tbc ? " *" : "")); text(230, y, l.detail, 10.5, false, ".35 .38 .37"); right(W - 60, y, l.amount.toLocaleString("en-IN"));
    y += 11; box(60, y, W - 120, .6, ".85 .83 .78"); y += 17;
  }
  box(48, y - 4, W - 96, 34, ".98 .969 .937"); text(60, y + 18, "Estimated total", 13, true); right(W - 60, y + 18, money(q.total), 14, true); y += 58;
  const notes = ["Tolls, parking, entry tickets and inter-state permits are extra, at actuals.", "Hotels and food are not included.", "The final bill depends on the actual km, days and hours used.", "This is an estimate, not a confirmed booking. We confirm by phone or WhatsApp."];
  if (q.tbc) notes.push("Rates marked * are still to be confirmed.");
  text(48, y, "Please note", 11, true); y += 18;
  for (const n of notes) { text(48, y, "-"); text(60, y, n, 10); y += 16; }
  box(0, H - 54, W, 54, green); text(48, H - 22, "Call or WhatsApp 90425 35499", 11, true, "1 1 1"); text(400, H - 22, "Coimbatore, Tamil Nadu", 10.5, false, gold);

  const stream = ops.join("\n");
  const objs = ["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Contents 4 0 R/Resources<</Font<</F 5 0 R/B 6 0 R>>>>>>`,
    `<</Length ${stream.length}>>\nstream\n${stream}\nendstream`,
    "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>", "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>"];
  let pdf = "%PDF-1.4\n";
  const at = objs.map((o, i) => { const p = pdf.length; pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; return p; });
  const x = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((p) => String(p).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return pdf;
}
if (typeof module !== "undefined") module.exports = { quotePdf }; else root.quotePdf = quotePdf;
})(typeof window === "undefined" ? globalThis : window);
