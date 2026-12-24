const $ = (id) => document.getElementById(id);
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
const openWa = (text) => window.open(waLink(text), "_blank", "noopener");
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
/* Red star beside anything still to be confirmed. */
const star = (on = true) => (on ? el("b", { className: "tbc", textContent: "✱", title: "To be confirmed" }) : "");

function isoDate(offset) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}
const fromIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const showDate = (s) => fromIso(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const picked = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value;
const findTrip = (name) => TRIPS.find((t) => t.place.toLowerCase() === name.trim().toLowerCase());

/* Booking box. mode is round, oneway, local or airport. */
const MODES = { outstation: [["round", "Round trip"], ["oneway", "One way"]], local: [["local", "Local hire"], ["airport", "Airport"]] };
let vehicle = "sedan";
let shown = false;

function setMode(mode) {
  const group = mode === "round" || mode === "oneway" ? "outstation" : "local";
  document.querySelector(`input[name="group"][value="${group}"]`).checked = true;
  $("modes").replaceChildren(...MODES[group].map(([id, label]) => {
    const input = el("input", { type: "radio", name: "mode", value: id, checked: id === mode });
    input.addEventListener("change", () => setMode(id));
    return el("label", { className: "tab" }, input, el("span", { textContent: label }));
  }));
  $("pack-f").hidden = mode !== "local";
  $("to-f").hidden = mode === "local";
  $("add-stop").hidden = $("stops").hidden = mode !== "round";
  $("end-f").hidden = mode !== "round";
  $("hr-f").hidden = mode === "round";
  $("start-l").textContent = mode === "round" ? "Start date" : "Date";
  $("km-l").textContent = mode === "round" ? "Round-trip km" : "Distance in km";
  $("hr-l").textContent = mode === "local" ? "Extra hours" : "Waiting hours";
  $("hours").value = 0;
  if (mode === "airport" && $("from").value === "Coimbatore") $("from").value = "Coimbatore Airport";
  if (mode !== "airport" && $("from").value === "Coimbatore Airport") $("from").value = "Coimbatore";
  if (mode === "local") $("km").value = PACKAGES[$("pack").value].includedKm;
  else fillDistance();
  stopTip();
  hideResult();
}

function fillDistance() {
  const t = findTrip($("to").value);
  const mode = picked("mode");
  $("km").value = t ? (mode === "round" ? t.km : t.km / 2) : "";
  if (t && mode === "round" && $("start").value) {
    const s = fromIso($("start").value);
    $("end").value = isoDate(Math.round((s - fromIso(isoDate(0))) / 864e5) + t.days - 1);
  }
}

function readTrip() {
  const mode = picked("mode");
  const t = { mode, from: $("from").value.trim(), to: $("to").value.trim(), km: Number($("km").value), hours: Number($("hours").value), days: 1, start: $("start").value, end: $("end").value, error: "", field: "",
    stops: [...document.querySelectorAll(".stop input")].map((i) => i.value.trim()).filter(Boolean) };
  const fail = (field, error) => { if (!t.error) Object.assign(t, { field, error }); };
  if (!t.from) fail("from", "Enter a pickup place.");
  if (mode !== "local" && !t.to) fail("to", "Enter a destination.");
  if (!t.start) fail("start", "Choose a date.");
  if (mode === "round") {
    if (!t.end || t.end < t.start) fail("end", "Choose a return date on or after the start date.");
    else t.days = Math.round((fromIso(t.end) - fromIso(t.start)) / 864e5) + 1;
  }
  if (!(t.km > 0 && t.km <= 10000)) fail("km", "Enter the approximate distance in km.");
  if (!(t.hours >= 0 && t.hours <= 24)) fail("hours", "Enter hours from 0 to 24.");
  return t;
}
/* Round trips use whichever outstation package costs less. */
function priceFor(t, v) {
  if (t.mode === "round") return bestOutstation(v, t.km, t.days);
  const pkg = t.mode === "local" ? $("pack").value : "oneway";
  return { pkg, q: quote({ pkg, vehicle: v, km: t.km, hours: t.hours }) };
}
const phoneDigits = () => $("mobile").value.replace(/\D/g, "");

function showError(field, msg) {
  $("error").textContent = msg;
  $("error").hidden = !msg;
  document.querySelectorAll("#book [aria-invalid]").forEach((n) => n.removeAttribute("aria-invalid"));
  if (field) $(field).setAttribute("aria-invalid", "true");
}
const stopTip = () => { $("stop-tip").hidden = picked("mode") !== "round" || !$("stops").children.length; };
function hideResult() { shown = false; $("result").hidden = true; $("check").hidden = false; showError("", ""); }

function render() {
  const t = readTrip();
  showError(t.field, t.error);
  if (t.error) { $("result").hidden = true; $("check").hidden = false; return t; }
  $("result").hidden = false;
  $("check").hidden = true;
  $("prices").replaceChildren(...Object.entries(VEHICLES).map(([id, v]) => {
    const { q } = priceFor(t, id);
    const input = el("input", { type: "radio", name: "car", value: id, checked: id === vehicle });
    input.addEventListener("change", () => { vehicle = id; renderLines(t); });
    return el("label", { className: "price" }, input, el("span", {}, v.name, " ", el("small", { textContent: v.seats })),
      el("strong", {}, rupees(q.total), star(q.tbc)));
  }));
  renderLines(t);
  return t;
}
function renderLines(t) {
  const { pkg, q } = priceFor(t, vehicle);
  const rows = [...q.lines, { label: "GST", detail: "5%", amount: q.tax }];
  $("lines").replaceChildren(...rows.map((l, i) => el("div", {},
    el("dt", {}, l.label === "Package fare" ? PACKAGES[pkg].name : l.label, el("span", { textContent: l.detail })),
    el("dd", {}, rupees(l.amount), star(q.tbc && i < rows.length - 1 || l.label === "Driver allowance")))));
}

function tripMessage(t) {
  const { pkg, q } = priceFor(t, vehicle);
  const kind = { round: "Outstation round trip", oneway: "One-way drop", local: "Local hire", airport: "Airport taxi" }[t.mode];
  const out = ["Hello Shri Simhavahini Travels, I would like to book a cab.", `Trip: ${kind} (${PACKAGES[pkg].name})`, `Pickup: ${t.from}`];
  if (t.mode !== "local") out.push(`Destination: ${t.to}`);
  if (t.mode === "round" && t.stops.length) out.push(`Also visiting: ${t.stops.join(", ")}`);
  out.push(`Date: ${showDate(t.start)}${t.mode === "round" ? " to " + showDate(t.end) : ""}`, `Vehicle: ${VEHICLES[vehicle].name}`, `Distance: about ${t.km} km`);
  if (t.mode !== "round" && t.hours) out.push(`${$("hr-l").textContent}: ${t.hours}`);
  out.push(`Mobile: ${phoneDigits()}`, `Website estimate: ${rupees(q.total)} with GST`);
  return out.join("\n");
}

for (const t of TRIPS) $("places").append(el("option", { value: t.place }));
for (const [id, p] of Object.entries(PACKAGES)) if (p.type === "local") $("pack").append(el("option", { value: id, textContent: `${p.name} (${p.note})` }));
$("start").min = $("end").min = isoDate(0);
$("start").value = $("end").value = isoDate(1);
setMode("round");

document.querySelectorAll('input[name="group"]').forEach((i) => i.addEventListener("change", () => setMode(MODES[i.value][0][0])));
$("pack").addEventListener("change", () => { $("km").value = PACKAGES[$("pack").value].includedKm; });
$("to").addEventListener("input", () => { if (findTrip($("to").value)) fillDistance(); });
$("start").addEventListener("change", () => {
  $("end").min = $("start").value;
  if ($("end").value < $("start").value) $("end").value = $("start").value;
});
$("add-stop").addEventListener("click", () => {
  const input = el("input", { maxLength: 80, autocomplete: "off" });
  input.setAttribute("list", "places");
  const row = el("div", { className: "stop" }, el("label", { className: "f" }, "Another city", input), el("button", { type: "button", textContent: "Remove" }));
  row.querySelector("button").addEventListener("click", () => { row.remove(); stopTip(); $("add-stop").hidden = false; $("add-stop").focus(); });
  $("stops").append(row);
  $("add-stop").hidden = $("stops").children.length >= 4;
  stopTip();
  input.focus();
});
for (const type of ["input", "change"]) $("book").addEventListener(type, (e) => {
  if (shown && !["car", "group", "mode"].includes(e.target.name) && e.target.id !== "mobile") render();
});
function check() {
  shown = true;
  const t = render();
  if (t.error) $(t.field).focus();
  return t;
}
$("book").addEventListener("submit", (e) => { e.preventDefault(); if (!check().error) $("result-h").focus(); });
$("send").addEventListener("click", () => {
  const t = readTrip();
  if (t.error) return check();
  const d = phoneDigits();
  if (d.length !== 10) { showError("mobile", "Enter your 10-digit mobile number so we can confirm the booking."); $("mobile").focus(); return; }
  showError("", "");
  openWa(tripMessage(t));
});
function goBook(mode) {
  setMode(mode);
  $("book").scrollIntoView();
  document.querySelector('input[name="mode"]:checked').focus({ preventScroll: true });
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); goBook(b.dataset.go); }));

/* Destinations */
for (const t of TRIPS) {
  const card = el("button", { type: "button", className: "dest" }, el("img", { src: `images/${t.id}.jpg`, alt: "", loading: "lazy" }),
    el("span", { className: "dest-t" }, el("strong", { textContent: t.place }), el("span", { textContent: t.about }),
      el("em", {}, `Sedan ${rupees(bestOutstation("sedan", t.km, t.days).q.total)}, ${plural(t.days, "day")}`)));
  card.addEventListener("click", () => {
    $("to").value = t.place;
    $("stops").replaceChildren();
    $("from").value = "Coimbatore";
    vehicle = "sedan";
    goBook("round");
    check();
    $("result-h").focus({ preventScroll: true });
  });
  $("dest").append(card);
}
document.querySelectorAll(".arrows button").forEach((b) => b.addEventListener("click", () => {
  const rail = $(b.dataset.for);
  rail.scrollBy({ left: Number(b.dataset.dir) * Math.max(280, rail.clientWidth * 0.8), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}));
$("view-all").addEventListener("click", () => {
  const all = $("dest").classList.toggle("all");
  $("dest-arrows").hidden = all;
  $("view-all").textContent = all ? "Show fewer" : "View all destinations";
  $("view-all").setAttribute("aria-expanded", all);
});

/* Fleet. Models are examples to be confirmed. */
const FLEET = {
  sedan: ["Such as Maruti Dzire", "City runs, airport drops and small families"],
  mpv: ["Such as Maruti Ertiga", "A third row, or extra room for luggage"],
  suv: ["Such as Toyota Innova Crysta", "Bigger families and hill roads"],
  travellerOrdinary: ["Such as Force Traveller", "Group outings, weddings and temple tours"],
  travellerPremium: ["Such as Force Traveller with pushback seats", "Longer group tours in more comfort"],
};
for (const [id, v] of Object.entries(VEHICLES)) {
  $("fleet-list").append(el("article", { className: "car" }, el("img", { src: `images/${id}.jpg`, alt: `Illustration of a ${v.name}`, loading: "lazy" }),
    el("div", { className: "car-t" }, el("h3", { textContent: v.name }), el("span", { className: "plate", textContent: v.seats }),
      el("p", {}, FLEET[id][0], star(), el("br"), FLEET[id][1]))));
}

/* Sample reviews. Replace every one with a real customer review before launch. */
const REVIEWS = [
  { stars: 5, text: "The car reached us ten minutes early and the driver knew every hairpin on the way to Ooty. A relaxed trip for our parents.", from: "Coimbatore" },
  { stars: 5, text: "We did Madurai and Rameswaram in three days. The final bill matched the estimate, apart from tolls and parking.", from: "Tiruppur" },
  { stars: 4, text: "Booked an MPV for a wedding in Kochi. Clean car, enough room for the luggage and easy to reach on the phone.", from: "Coimbatore" },
  { stars: 5, text: "Early morning airport drop, on time and polite. I have saved the number for the next one.", from: "Pollachi" },
];
REVIEWS.forEach((r, i) => {
  const stars = el("div", { className: "stars" }, "★".repeat(r.stars) + "☆".repeat(5 - r.stars), el("span", { textContent: `${r.stars}/5` }));
  $("rev").append(el("article", { className: "review" }, el("blockquote", {}, stars, r.text),
    el("footer", {}, el("strong", {}, `Sample customer ${i + 1}`, star()), el("span", { textContent: r.from }))));
});

/* Tariff */
function renderTariff() {
  const v = picked("tariff");
  $("tariff-body").replaceChildren(...Object.values(PACKAGES).map((p) => {
    const r = p.rates[v];
    const day = p.type === "outstation" ? " a day" : "";
    const cell = (label, value, filler) => {
      const td = el("td", { className: value ? "" : "none" }, el("span", {}, value || "–", star(Boolean(value && filler))));
      td.dataset.l = label;
      return td;
    };
    const f = r && r.tbc;
    return el("tr", {}, el("th", { scope: "row", textContent: p.name }),
      cell("Fare", !r ? "On request" : r.base ? rupees(r.base) + day : `${rupees(r.km)} a km`, f),
      cell("Included", p.type === "custom" || p.type === "oneway" ? "" : p.note),
      cell("Extra km", r && r.base ? rupees(r.km) : "", f),
      cell(p.type === "oneway" ? "Waiting hour" : "Extra hour", r && r.hr ? rupees(r.hr) : "", f),
      cell("Driver allowance", r && r.driver ? rupees(r.driver) + day : "", true));
  }));
}
for (const [id, v] of Object.entries(VEHICLES)) {
  const input = el("input", { type: "radio", name: "tariff", value: id, checked: id === "sedan" });
  input.addEventListener("change", renderTariff);
  $("tariff-tabs").append(el("label", { className: "chip" }, input, el("span", { textContent: v.name })));
}
renderTariff();

/* Contact form, WhatsApp links and mobile menu */
$("enquiry").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => $(id).value.trim();
  openWa(["Hello Shri Simhavahini Travels, I have an enquiry.", `Name: ${v("e-name")}`, `Phone: ${v("e-phone")}`, v("e-email") && `Email: ${v("e-email")}`, v("e-sub") && `Subject: ${v("e-sub")}`, `Message: ${v("e-msg")}`].filter(Boolean).join("\n"));
});
document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
const menu = (open) => { $("nav").classList.toggle("open", open); $("menu-btn").setAttribute("aria-expanded", open); };
$("menu-btn").addEventListener("click", () => menu(!$("nav").classList.contains("open")));
$("nav").addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
