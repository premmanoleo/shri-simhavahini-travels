/* Page behaviour: booking box, tariff table, enquiry form and menu. Works on every page. */
const $ = (id) => document.getElementById(id);
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (text, to = CONTACT.whatsapp) => `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
const openWa = (text, to) => window.open(waLink(text, to), "_blank", "noopener");
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const picked = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value;

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
/* Red star beside anything still to be confirmed. */
const star = (on = true) => (on ? el("b", { className: "tbc", textContent: "✱", title: "To be confirmed" }) : "");

function booking() {
  const isoDate = (offset, from = new Date()) => {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  };
  const fromIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const showDate = (s) => fromIso(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  let vehicle = "sedan", shown = false, manualKm = false, manualEnd = false, tour = null, ref = "";

  const stopInputs = () => [...document.querySelectorAll(".stop input")];
  const stops = () => stopInputs().map((i) => i.value.trim()).filter(Boolean);
  const setMode = (mode) => { document.querySelector(`input[name="mode"][value="${mode}"]`).checked = true; modeChanged(); };

  function modeChanged() {
    const mode = picked("mode");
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
    if (mode !== "round") setTour(null);
    manualKm = manualEnd = false;
    $("km").value = mode === "local" ? PACKAGES[$("pack").value].includedKm : "";
    updateRoute();
    hideResult();
  }

  function setTour(t) {
    tour = t;
    $("tour-tag").hidden = !t;
    $("tour-tag").textContent = t ? `${t.name}, ${plural(t.days, "day")}` : "";
  }

  /* Fills the distance and return date when every place is one we know. */
  function updateRoute() {
    const mode = picked("mode");
    const known = mode === "local" ? null : mode === "round" ? roundTrip($("from").value, [$("to").value.trim(), ...stops()].filter(Boolean)) : oneWay($("from").value, $("to").value);
    const trip = tour ? { km: tourKm(tour), days: tour.days } : known;
    if (trip && !manualKm) $("km").value = trip.km;
    if (!trip && !manualKm && mode !== "local") $("km").value = "";
    if (trip && mode === "round" && !manualEnd && $("start").value) $("end").value = isoDate(trip.days - 1, fromIso($("start").value));
    $("route").hidden = !trip || manualKm;
    if (trip) $("route-t").textContent = mode === "round" ? `About ${trip.km} km in all. We suggest ${plural(trip.days, "day")}.` : `About ${trip.km} km one way.`;
    const asked = mode !== "local" && $("to").value.trim() !== "";
    $("km-f").hidden = !(mode === "local" || manualKm || (asked && !trip));
    $("km-tip").hidden = !(asked && !trip && !manualKm);
  }

  function readTrip() {
    const mode = picked("mode");
    const t = { mode, from: $("from").value.trim(), to: $("to").value.trim(), km: Number($("km").value), hours: Number($("hours").value), days: 1, start: $("start").value, end: $("end").value, stops: stops(), error: "", field: "" };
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
  function hideResult() { shown = false; ref = ""; $("result").hidden = true; $("check").hidden = false; showError("", ""); }

  /* The fare lines, with the package name in place of "Package fare". */
  function fareLines(t) {
    const { pkg, q } = priceFor(t, vehicle);
    return [...q.lines.map((l) => ({ ...l, label: l.label === "Package fare" ? PACKAGES[pkg].name : l.label, tbc: q.tbc || l.label === "Driver allowance" })), { label: "GST", detail: "5%", amount: q.tax, tbc: false }];
  }
  function render() {
    const t = readTrip();
    showError(t.field, t.error);
    $("result").hidden = Boolean(t.error);
    $("check").hidden = !t.error;
    if (t.error) return t;
    ref ||= newRef();
    $("ref").textContent = ref;
    $("prices").replaceChildren(...Object.entries(VEHICLES).map(([id, v]) => {
      const { q } = priceFor(t, id);
      const input = el("input", { type: "radio", name: "car", value: id, checked: id === vehicle });
      input.addEventListener("change", () => { vehicle = id; renderLines(t); });
      return el("label", { className: "price" }, input, el("span", {}, v.name, " ", el("small", { textContent: v.seats })), el("strong", {}, rupees(q.total), star(q.tbc)));
    }));
    renderLines(t);
    return t;
  }
  const renderLines = (t) => $("lines").replaceChildren(...fareLines(t).map((l) => el("div", {}, el("dt", {}, l.label, el("span", { textContent: l.detail })), el("dd", {}, rupees(l.amount), star(l.tbc)))));

  const KINDS = { round: "Outstation round trip", oneway: "One-way drop", local: "Local hire", airport: "Airport taxi" };
  /* Trip details as label and value pairs, shared by WhatsApp, the shared estimate and the PDF. */
  function tripRows(t) {
    const { pkg } = priceFor(t, vehicle);
    const rows = [["Trip", tour ? tour.name : KINDS[t.mode] + (KINDS[t.mode] === PACKAGES[pkg].name ? "" : ` (${PACKAGES[pkg].name})`)], ["Pickup", t.from]];
    if (t.mode !== "local") rows.push(["Destination", t.to]);
    if (t.mode === "round" && t.stops.length) rows.push(["Also visiting", t.stops.join(", ")]);
    rows.push(["Date", showDate(t.start) + (t.mode === "round" ? " to " + showDate(t.end) : "")], ["Vehicle", `${VEHICLES[vehicle].name} (${VEHICLES[vehicle].seats} seats)`], ["Distance", `about ${t.km} km`]);
    if (t.mode !== "round" && t.hours) rows.push([$("hr-l").textContent, String(t.hours)]);
    return rows;
  }
  const asText = (rows) => rows.map(([k, v]) => `${k}: ${v}`);

  for (const p of PLACES) $("places").append(el("option", { value: p.name }));
  for (const [id, p] of Object.entries(PACKAGES)) if (p.type === "local") $("pack").append(el("option", { value: id, textContent: `${p.name} (${p.note})` }));
  $("start").min = $("end").min = isoDate(0);
  $("start").value = $("end").value = isoDate(1);

  document.querySelectorAll('input[name="mode"]').forEach((i) => i.addEventListener("change", modeChanged));
  $("pack").addEventListener("change", () => { $("km").value = PACKAGES[$("pack").value].includedKm; });
  const placesChanged = () => { setTour(null); manualKm = manualEnd = false; updateRoute(); };
  for (const id of ["from", "to"]) $(id).addEventListener("input", placesChanged);
  $("km").addEventListener("input", () => { if (picked("mode") !== "local") manualKm = true; });
  $("km-edit").addEventListener("click", () => { manualKm = true; updateRoute(); $("km").focus(); });
  $("start").addEventListener("change", () => {
    $("end").min = $("start").value;
    updateRoute();
    if ($("end").value < $("start").value) $("end").value = $("start").value;
  });
  $("end").addEventListener("change", () => { manualEnd = true; });

  function addStop(value = "") {
    const input = el("input", { maxLength: 80, autocomplete: "off", value });
    input.setAttribute("list", "places");
    const row = el("div", { className: "stop" }, el("label", { className: "f" }, "Another place", input), el("button", { type: "button", textContent: "Remove" }));
    input.addEventListener("input", placesChanged);
    row.querySelector("button").addEventListener("click", () => { row.remove(); placesChanged(); $("add-stop").hidden = false; $("add-stop").focus(); if (shown) render(); });
    $("stops").append(row);
    $("add-stop").hidden = $("stops").children.length >= 5;
    return input;
  }
  $("add-stop").addEventListener("click", () => addStop().focus());

  for (const type of ["input", "change"]) $("book").addEventListener(type, (e) => {
    if (shown && !["car", "mode"].includes(e.target.name) && e.target.id !== "mobile") render();
  });
  function check() {
    shown = true;
    const t = render();
    if (t.error) { if (t.field === "km") $("km-f").hidden = false; $(t.field).focus(); }
    return t;
  }
  $("book").addEventListener("submit", (e) => { e.preventDefault(); if (!check().error) $("result-h").focus(); });
  $("send").addEventListener("click", () => {
    const t = readTrip();
    if (t.error) return check();
    if (phoneDigits().length !== 10) { showError("mobile", "Enter your 10-digit mobile number so we can confirm the booking."); $("mobile").focus(); return; }
    showError("", "");
    openWa(["Hello Shri Simhavahini Travels, I would like to book a cab.", `Reference: ${ref}`, ...asText(tripRows(t)), `Mobile: ${phoneDigits()}`, `Website estimate: ${rupees(priceFor(t, vehicle).q.total)} with GST`].join("\n"));
  });
  $("share").addEventListener("click", () => {
    const t = readTrip();
    if (t.error) return check();
    openWa(["Cab estimate from Shri Simhavahini Travels, Coimbatore", `Reference: ${ref}`, ...asText(tripRows(t)), `Estimate: ${rupees(priceFor(t, vehicle).q.total)} with GST. Tolls, parking and permits extra.`, "Call or WhatsApp: 90425 35499"].join("\n"), "");
  });
  $("pdf").addEventListener("click", () => {
    const t = readTrip();
    if (t.error) return check();
    const lines = fareLines(t);
    const pdf = quotePdf({ ref, date: showDate(isoDate(0)), rows: tripRows(t), lines, total: priceFor(t, vehicle).q.total, tbc: lines.some((l) => l.tbc) });
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    const a = el("a", { href: url, download: `Simhavahini-estimate-${ref}.pdf` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });
  $("ask").addEventListener("click", () => {
    const list = [$("to").value.trim(), ...stops()].filter(Boolean).join(", ");
    openWa(["Hello Shri Simhavahini Travels, please send me a fare.", `Trip: ${KINDS[picked("mode")]}`, `Pickup: ${$("from").value.trim()}`, `Destination: ${list}`, `Date: ${showDate($("start").value || isoDate(1))}`].join("\n"));
  });

  function goBook(mode, focus = true) {
    setMode(mode);
    $("book").scrollIntoView();
    if (focus) document.querySelector('input[name="mode"]:checked').focus({ preventScroll: true });
  }
  function bookTour(t) {
    $("stops").replaceChildren();
    $("from").value = "Coimbatore";
    goBook("round", false);
    const [first, ...rest] = t.stops.map((id) => PLACES.find((p) => p.id === id).name);
    $("to").value = first;
    rest.forEach((n) => addStop(n));
    setTour(t);
    updateRoute();
    check();
    $("result-h").focus({ preventScroll: true });
  }
  document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); goBook(b.dataset.go); }));
  document.querySelectorAll("[data-tour]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); bookTour(TOURS.find((t) => t.id === b.dataset.tour)); }));

  const d = $("book").dataset;
  if (d.car) vehicle = d.car;
  setMode(d.mode || "round");
  if (d.to) { $("to").value = d.to; updateRoute(); }
  const asked = TOURS.find((t) => t.id === new URLSearchParams(location.search).get("tour"));
  if (asked) bookTour(asked);
}
if ($("book")) booking();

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
if ($("tariff-tabs")) {
  for (const [id, v] of Object.entries(VEHICLES)) {
    const input = el("input", { type: "radio", name: "tariff", value: id, checked: id === "sedan" });
    input.addEventListener("change", renderTariff);
    $("tariff-tabs").append(el("label", { className: "chip" }, input, el("span", { textContent: v.name })));
  }
  renderTariff();
  document.querySelectorAll("[data-tariff]").forEach((a) => a.addEventListener("click", () => { document.querySelector(`input[name="tariff"][value="${a.dataset.tariff}"]`).checked = true; renderTariff(); }));
}

/* Contact form, WhatsApp links and mobile menu */
$("enquiry")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => $(id).value.trim();
  openWa(["Hello Shri Simhavahini Travels, I have an enquiry.", `Name: ${v("e-name")}`, `Phone: ${v("e-phone")}`, v("e-email") && `Email: ${v("e-email")}`, `Message: ${v("e-msg")}`].filter(Boolean).join("\n"));
});
document.querySelectorAll("[data-wa]").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
const menu = (open) => { $("nav").classList.toggle("open", open); $("menu-btn").setAttribute("aria-expanded", open); };
$("menu-btn").addEventListener("click", () => menu(!$("nav").classList.contains("open")));
$("nav").addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
