/* All rates, contact numbers and the fare calculation live in this file.
   To change a price, edit it here: the calculator, tariff table and trip
   ideas all update together. Amounts are in rupees.
   tbc: true marks a filler that Anand has to confirm. The site shows a star beside it. */
const CONTACT = { whatsapp: "919042535499" };
const GST_RATE = 0.05;

const VEHICLES = {
  sedan: { name: "Sedan", seats: "4 + 1" },
  mpv: { name: "MPV", seats: "6 + 1" },
  suv: { name: "SUV", seats: "7 + 1" },
  travellerOrdinary: { name: "Traveller, Ordinary", seats: "12 + 1" },
  travellerPremium: { name: "Traveller, Premium", seats: "12 + 1" },
};

/* type: "oneway" (per km), "local" (one day), "outstation" (per day), "custom"
   base = package fare, km = extra km rate, hr = extra hour rate, driver = allowance per day
   A vehicle with no entry is quoted "On request". */
const PACKAGES = {
  oneway: { name: "One-way drop", note: "Pay per km", type: "oneway", includedKm: 0, rates: {
    sedan: { base: 0, km: 13, hr: 50, driver: 0 },
    mpv: { base: 0, km: 17, hr: 75, driver: 0 },
    suv: { base: 0, km: 21, hr: 100, driver: 0 },
    travellerOrdinary: { base: 0, km: 28, hr: 150, driver: 0, tbc: true },
    travellerPremium: { base: 0, km: 35, hr: 200, driver: 0, tbc: true } } },
  half: { name: "Half-day local", note: "4 hrs, 40 km", type: "local", includedKm: 40, rates: {
    sedan: { base: 1400, km: 13, hr: 300, driver: 0 },
    mpv: { base: 1900, km: 16, hr: 400, driver: 0 },
    suv: { base: 2500, km: 19, hr: 500, driver: 0 },
    travellerOrdinary: { base: 4000, km: 25, hr: 600, driver: 0, tbc: true },
    travellerPremium: { base: 5000, km: 30, hr: 750, driver: 0, tbc: true } } },
  city: { name: "City package", note: "6 hrs, 60 km", type: "local", includedKm: 60, rates: {
    sedan: { base: 1950, km: 13, hr: 300, driver: 0, tbc: true },
    mpv: { base: 2650, km: 15, hr: 375, driver: 0, tbc: true },
    suv: { base: 3500, km: 18, hr: 475, driver: 0, tbc: true },
    travellerOrdinary: { base: 5000, km: 24, hr: 600, driver: 0, tbc: true },
    travellerPremium: { base: 6200, km: 30, hr: 750, driver: 0, tbc: true } } },
  full: { name: "Full-day local", note: "8 hrs, 80 km", type: "local", includedKm: 80, rates: {
    sedan: { base: 2500, km: 12, hr: 300, driver: 0 },
    mpv: { base: 3400, km: 14, hr: 350, driver: 0 },
    suv: { base: 4500, km: 17, hr: 450, driver: 0 },
    travellerOrdinary: { base: 6000, km: 24, hr: 600, driver: 0, tbc: true },
    travellerPremium: { base: 7500, km: 30, hr: 750, driver: 0, tbc: true } } },
  extended: { name: "Extended local", note: "10 hrs, 100 km", type: "local", includedKm: 100, rates: {
    sedan: { base: 2700, km: 12, hr: 300, driver: 0 },
    mpv: { base: 3700, km: 14, hr: 350, driver: 0 },
    suv: { base: 4700, km: 17, hr: 450, driver: 0 },
    travellerOrdinary: { base: 6500, km: 24, hr: 600, driver: 0, tbc: true },
    travellerPremium: { base: 8200, km: 30, hr: 750, driver: 0, tbc: true } } },
  out100: { name: "Outstation short", note: "100 km a day", type: "outstation", includedKm: 100, rates: {
    sedan: { base: 2500, km: 12, hr: 0, driver: 400 },
    mpv: { base: 3500, km: 15, hr: 0, driver: 400 },
    suv: { base: 4500, km: 17, hr: 0, driver: 500 },
    travellerOrdinary: { base: 6000, km: 22, hr: 0, driver: 600, tbc: true },
    travellerPremium: { base: 7500, km: 28, hr: 0, driver: 600, tbc: true } } },
  out300: { name: "Outstation standard", note: "300 km a day", type: "outstation", includedKm: 300, rates: {
    sedan: { base: 3600, km: 13, hr: 0, driver: 400 },
    mpv: { base: 4500, km: 16, hr: 0, driver: 400 },
    suv: { base: 5100, km: 19, hr: 0, driver: 500 },
    travellerOrdinary: { base: 7500, km: 24, hr: 0, driver: 600, tbc: true },
    travellerPremium: { base: 9500, km: 30, hr: 0, driver: 600, tbc: true } } },
  multi: { name: "Multi-day tour", note: "Planned with you", type: "custom", includedKm: 0, rates: {} },
};

/* Approximate round-trip km from Coimbatore and suggested days. All to be confirmed. */
const TRIPS = [
  { id: "ooty", place: "Ooty", km: 180, days: 1, about: "Tea slopes, the lake and the toy train" },
  { id: "kotagiri", place: "Kotagiri", km: 140, days: 1, about: "Quiet Nilgiri viewpoints and tea estates" },
  { id: "kodaikanal", place: "Kodaikanal", km: 350, days: 2, about: "Pine forest and the star-shaped lake" },
  { id: "kochi", place: "Kochi", km: 380, days: 2, about: "Fort Kochi and the Chinese fishing nets" },
  { id: "alleppey", place: "Alleppey", km: 490, days: 2, about: "Houseboats on the backwaters" },
  { id: "varkala", place: "Varkala", km: 720, days: 3, about: "Red cliffs above the Arabian Sea" },
  { id: "madikeri", place: "Madikeri", km: 600, days: 3, about: "Coorg coffee country and waterfalls" },
  { id: "tirupati", place: "Tirupati", km: 1000, days: 3, about: "Tirumala Venkateswara temple" },
  { id: "tiruvannamalai", place: "Tiruvannamalai", km: 600, days: 2, about: "Arunachaleswarar temple and Girivalam" },
  { id: "pondicherry", place: "Pondicherry", km: 760, days: 3, about: "French streets and the sea promenade" },
  { id: "rameswaram", place: "Rameswaram", km: 878, days: 3, about: "Ramanathaswamy temple and Pamban bridge" },
  { id: "srirangam", place: "Srirangam Temple", km: 430, days: 1, about: "Sri Ranganathaswamy temple, Tiruchirappalli" },
  { id: "madurai", place: "Madurai Meenakshi Amman Temple", km: 430, days: 1, about: "The painted gopurams of the old city" },
  { id: "wayanad", place: "Wayanad", km: 420, days: 2, about: "Forest, falls and hill roads in Kerala" },
];

/* Returns null when the fare is on request. */
function quote({ pkg, vehicle, km, days = 1, hours = 0, gst = true }) {
  const p = PACKAGES[pkg];
  const r = p.rates[vehicle];
  if (!r) return null;
  const d = p.type === "outstation" ? days : 1;
  const includedKm = p.includedKm * d;
  const extraKm = Math.max(0, km - includedKm);
  const lines = [];
  if (r.base) lines.push({ label: "Package fare", detail: p.type === "outstation" ? `${d} × ₹${r.base.toLocaleString("en-IN")}` : p.note, amount: r.base * d });
  if (extraKm) lines.push({ label: p.type === "oneway" ? "Distance" : "Extra distance", detail: `${extraKm} km × ₹${r.km}`, amount: extraKm * r.km });
  if (hours && r.hr) lines.push({ label: p.type === "oneway" ? "Waiting time" : "Extra time", detail: `${hours} hr × ₹${r.hr}`, amount: hours * r.hr });
  if (r.driver) lines.push({ label: "Driver allowance", detail: `${d} × ₹${r.driver}`, amount: r.driver * d });
  const fare = lines.reduce((sum, l) => sum + l.amount, 0);
  const tax = gst ? Math.round(fare * GST_RATE) : 0;
  return { tbc: Boolean(r.tbc), lines, includedKm, extraKm, fare, tax, total: Math.round(fare) + tax };
}

/* The cheaper of the two outstation packages for a trip. */
function bestOutstation(vehicle, km, days, gst = true) {
  return ["out100", "out300"]
    .map((pkg) => ({ pkg, q: quote({ pkg, vehicle, km, days, gst }) }))
    .filter((x) => x.q)
    .sort((a, b) => a.q.total - b.q.total)[0] || null;
}

if (typeof module !== "undefined") module.exports = { PACKAGES, VEHICLES, TRIPS, quote, bestOutstation };
