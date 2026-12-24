(function (root) {
const node = typeof module !== "undefined";
const { PLACES: P, LEG_IDS: IDS, LEGS: KM } = node ? { ...require("./data/places.js"), ...require("./data/distances.js") } : { PLACES, LEG_IDS, LEGS };
/* Works out road distance, driving time and trip length for places the site knows.
   "cbe" is Coimbatore: every car starts from and returns to the office there. */
const ALIASES = {
  madurai: ["madurai", "meenakshi temple"], srirangam: ["srirangam", "trichy", "tiruchirappalli", "tiruchirapalli"], thanjavur: ["thanjavur", "tanjore", "tanjavur"],
  mysore: ["mysore", "mysuru"], madikeri: ["madikeri", "coorg", "kodagu"], kochi: ["kochi", "cochin", "ernakulam", "fort kochi"], alleppey: ["alleppey", "alappuzha", "alleppy"],
  guruvayoor: ["guruvayoor", "guruvayur"], tirupati: ["tirupati", "tirumala", "tirupathi", "thirupathi"], tiruvannamalai: ["tiruvannamalai", "thiruvannamalai"],
  pondicherry: ["pondicherry", "puducherry", "pondy"], ooty: ["ooty", "udhagamandalam", "coonoor"], kodaikanal: ["kodaikanal", "kodai"], rameswaram: ["rameswaram", "rameshwaram"],
  mahabalipuram: ["mahabalipuram", "mamallapuram"], chettinad: ["chettinad", "karaikudi"], kanyakumari: ["kanyakumari", "kanniyakumari", "cape comorin"],
  athirappilly: ["athirappilly", "athirapally", "athirapilly"], thekkady: ["thekkady", "periyar", "kumily"], topslip: ["topslip", "top slip"], palani: ["palani", "pazhani"],
  kumbakonam: ["kumbakonam"], cbe: ["coimbatore", "coimbatore airport", "kovai", "cbe"],
};
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
/* Place id for what the customer typed, or null. */
function findPlace(text) {
  const t = plain(text);
  if (!t) return null;
  for (const p of P) if ([p.id, p.name, p.short].some((n) => plain(n) === t)) return p.id;
  for (const [id, names] of Object.entries(ALIASES)) if (names.includes(t)) return id;
  return null;
}
function legKm(a, b) {
  if (a === b) return 0;
  if (a === "cbe" || b === "cbe") return P.find((p) => p.id === (a === "cbe" ? b : a)).km;
  const [i, j] = [IDS.indexOf(a), IDS.indexOf(b)].sort((x, y) => x - y);
  return KM[j][i];
}
const pathKm = (ids) => ids.slice(1).reduce((sum, id, i) => sum + legKm(ids[i], id), 0);
/* Round trip: office, pickup, each place in order, back to pickup and office.
   Returns null if any place is unknown. */
function roundTrip(from, stops) {
  const ids = [findPlace(from), ...stops.map(findPlace)];
  if (ids.includes(null) || !stops.length) return null;
  const km = pathKm(["cbe", ...ids, ids[0], "cbe"]);
  if (!km) return null;
  const visits = [...new Set(ids.slice(1))].filter((id) => id !== "cbe").map((id) => P.find((p) => p.id === id).days);
  const days = Math.max(1, visits.reduce((a, b) => a + b, 0) - Math.max(0, visits.length - 1), Math.ceil(km / 450));
  return { km, days };
}
function oneWay(from, to) {
  const ids = [findPlace(from), findPlace(to)];
  if (ids.includes(null)) return null;
  const km = legKm(...ids);
  return km ? { km, days: 1 } : null;
}
/* Full circuit for a tour package, with an allowance for local running. */
const tourKm = (tour) => pathKm(["cbe", ...tour.stops, "cbe"]) + tour.extra;
/* Unique-enough reference so the customer and office can find the same quote. */
function newRef(date = new Date(), rnd = Math.random) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const two = (n) => String(n).padStart(2, "0");
  return `SST-${two(date.getFullYear() % 100)}${two(date.getMonth() + 1)}${two(date.getDate())}-${Array.from({ length: 4 }, () => abc[Math.floor(rnd() * abc.length)]).join("")}`;
}
const api = { findPlace, legKm, roundTrip, oneWay, tourKm, newRef };
if (node) module.exports = api; else Object.assign(root, api);
})(typeof window === "undefined" ? globalThis : window);
