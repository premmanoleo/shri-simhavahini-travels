/* Shared pieces used by every page: head, header, footer, booking form, icons. */
const { PACKAGES, VEHICLES, bestOutstation, CONTACT } = require("../tariff.js");
const { CATEGORIES, PLACES, TOURS } = require("../data/places.js");

/* Switch LIVE to true on launch day: it removes the preview notice and lets Google list the site.
   Set SITE to the final domain first. GA is the Google Analytics id, for example "G-XXXXXXX". */
const LIVE = false;
const SITE = "https://premmanoleo.github.io/shri-simhavahini-travels/";
const GA = "";

const star = '<b class="tbc" title="To be confirmed">✱</b>';
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const wa = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
const place = (id) => PLACES.find((p) => p.id === id);
const taxiUrl = (id) => `taxi/coimbatore-to-${id}.html`;
const nights = (d) => (d > 1 ? `${plural(d, "day")}, ${plural(d - 1, "night")}` : "1 day");

const ICONS = {
  shield: '<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16M6 16v2.500M18 16v2.500M7.500 14h.01M16.500 14h.01"/>',
  bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  road: '<path d="M8 3L4 21M16 3l4 18M12 4v3M12 11v3M12 18v3"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  plane: '<path d="M10.500 14L3 11l1.500-1.500 7 .5 5-5c1-1 2.800-1.300 3.500-.500s.5 2.500-.5 3.500l-5 5 .5 7L13.500 21z"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5.500a3 3 0 0 1 0 5M18 14.500c2 .8 3 2.800 3 5.500"/>',
  bag: '<rect x="5" y="8" width="14" height="12" rx="2"/><path d="M9 8V5h6v3M9 12v4M15 12v4"/>',
  snow: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9"/><path d="M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',
  phone: '<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
  chat: '<path d="M4 20l1.300-4A8.500 8.500 0 1 1 8.500 19z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a5 5 0 0 1-1.800-1.800l.8-1-1-2z"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

function picture(id, r, { small = true, lazy = true, alt = "" } = {}) {
  return `<img src="${r}images/places/${id}${small ? "-s" : ""}.webp" alt="${esc(alt)}" width="${small ? 640 : 1600}" height="${small ? 440 : 900}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'}>`;
}

/* preset: { to, mode, car, title } */
function bookingForm(r, preset = {}) {
  const d = Object.entries({ to: preset.to, mode: preset.mode, car: preset.car }).filter(([, v]) => v).map(([k, v]) => ` data-${k}="${esc(v)}"`).join("");
  return `<form class="book" id="book" novalidate${d}>
  <h2 class="book-top">${preset.title || "Get an instant estimate"}</h2>
  <div class="book-in">
    <div class="tabs" role="group" aria-label="Trip type">
      ${[["round", "Round trip"], ["oneway", "One way"], ["local", "Local hire"], ["airport", "Airport"]].map(([v, l], i) => `<label class="tab"><input type="radio" name="mode" value="${v}"${i ? "" : " checked"}><span>${l}</span></label>`).join("\n      ")}
    </div>
    <p class="tour-tag" id="tour-tag" hidden></p>
    <label class="f" id="pack-f" hidden>Package <select id="pack"></select></label>
    <label class="f">Pickup <input id="from" value="Coimbatore" list="places" maxlength="80" autocomplete="off"></label>
    <div id="to-f">
      <label class="f">Destination <input id="to" list="places" placeholder="Where would you like to go?" maxlength="80" autocomplete="off"></label>
      <datalist id="places"></datalist>
      <div id="stops"></div>
      <button class="add" id="add-stop" type="button">+ Add another place</button>
    </div>
    <div class="pair">
      <label class="f"><span id="start-l">Start date</span> <input id="start" type="date"></label>
      <label class="f" id="end-f">Return date <input id="end" type="date"></label>
      <label class="f" id="hr-f" hidden><span id="hr-l">Extra hours</span> <input id="hours" type="number" min="0" max="24" value="0" inputmode="numeric"></label>
    </div>
    <p class="route" id="route" hidden><span id="route-t"></span> <button type="button" id="km-edit">Change km</button></p>
    <div id="km-f" hidden>
      <label class="f"><span id="km-l">Round-trip km</span> <input id="km" type="number" min="1" max="10000" inputmode="numeric"></label>
      <p class="fine" id="km-tip" hidden>We do not have the distance for this place yet. Enter the approximate km, or <button type="button" class="inline" id="ask">ask us for a fare on WhatsApp</button>.</p>
    </div>
    <p class="error" id="error" role="alert" hidden></p>
    <button class="btn btn-go wide" id="check" type="submit">Check fare</button>
    <div id="result" hidden>
      <h3 id="result-h" tabindex="-1">Choose your vehicle</h3>
      <div id="prices"></div>
      <dl id="lines"></dl>
      <p class="fine">Includes 5% GST. Parking, tolls and inter-state permits are charged at actuals. Reference <b id="ref"></b></p>
      <label class="f">Mobile number <span class="tel"><b>+91</b><input id="mobile" type="tel" inputmode="numeric" maxlength="12" autocomplete="tel-national" placeholder="10-digit number"></span></label>
      <button class="btn btn-go wide" id="send" type="button">Book on WhatsApp</button>
      <div class="pair">
        <button class="btn btn-line" id="share" type="button">Share estimate</button>
        <button class="btn btn-line" id="pdf" type="button">Download PDF</button>
      </div>
    </div>
  </div>
</form>`;
}

/* path is the file's place in the site, r is the way back to the top folder. */
function page({ path, title, desc, body, schema = [], lang = "en-IN", share = "images/share.jpg", alt = "" }) {
  const r = "../".repeat(path.split("/").length - 1);
  const url = SITE + path.replace(/(^|\/)index\.html$/, "$1");
  const home = path === "index.html" ? "" : r + "index.html";
  const nav = [[`${home}#about`, "About"], [`${home}#services`, "Services"], [r + "destinations.html", "Destinations"], [r + "tour-packages.html", "Tour packages"], [`${home}#fleet`, "Fleet"], [`${home}#tariff`, "Tariff"], [`${home}#faq`, "FAQs"], [`${home}#contact`, "Contact"]];
  const hasForm = body.includes('id="book"');
  const bookHref = hasForm ? "#book" : `${r}index.html#book`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${LIVE ? "" : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${url}">
${alt}<meta property="og:type" content="website">
<meta property="og:site_name" content="Shri Simhavahini Travels">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${share}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#12372A">
<link rel="icon" href="${r}images/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500..700&family=Poppins:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${r}styles.css">
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...s }).replace(/</g, "\\u003c")}</script>\n`).join("")}${GA ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>\n<script>window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA}")</script>\n` : ""}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${LIVE ? "" : `<p class="notice">Preview copy. Details marked ${star} are to be confirmed before launch.</p>\n`}<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="${home || "#main"}"><img src="${r}images/logo.svg" alt="" width="52" height="52"><span>Shri Simhavahini <small>Travels</small></span></a>
    <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">
      ${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join("\n      ")}
      ${lang === "ta" ? `<a href="${r}index.html" lang="en">English</a>` : `<a href="${r}ta/index.html" lang="ta">தமிழ்</a>`}
    </nav>
    <a class="btn btn-gold top-book" href="${bookHref}">Book now</a>
  </div>
</header>

<main id="main">
${body}
</main>

<footer class="foot-all">
  <div class="wrap foot">
    <div><a class="brand" href="${home || "#main"}"><img src="${r}images/logo.svg" alt="" width="64" height="64"><span>Shri Simhavahini <small>Travels</small></span></a>
      <p class="tagline">Making Every Mile a Beautiful Memory</p>
      <p>GN Mills, Coimbatore ${star}<br><a href="tel:+919042535499">90425 35499</a></p><p>In association with ezFleet ${star}</p></div>
    <div><h3>Services</h3><a href="${r}outstation-taxi-coimbatore.html">Outstation taxi</a><a href="${r}coimbatore-airport-taxi.html">Airport taxi</a><a href="${r}innova-suv-rental-coimbatore.html">Innova and SUV rental</a><a href="${r}tempo-traveller-rental-coimbatore.html">Tempo Traveller rental</a><a href="${r}spiritual-tours-from-coimbatore.html">Spiritual tours</a></div>
    <div><h3>Popular routes</h3>${["ooty", "munnar", "kodaikanal", "tirupati", "rameswaram", "mysore"].map((id) => `<a href="${r}${taxiUrl(id)}">Coimbatore to ${place(id).short}</a>`).join("")}</div>
    <div><h3>Useful links</h3><a href="${r}tour-packages.html">Tour packages</a><a href="${home}#tariff">Tariff</a><a href="${home}#faq">FAQs</a><a href="${r}cancellation-policy.html">Cancellation and refunds</a><a href="${r}privacy-policy.html">Privacy policy</a><a href="${r}credits.html">Photo credits</a></div>
  </div>
  <p class="wrap copy">© 2026 Shri Simhavahini Travels. All rights reserved.</p>
</footer>

<a class="wa" data-wa="Hello, I would like to book a cab." href="${wa("Hello, I would like to book a cab.")}" aria-label="Chat on WhatsApp">${ico("chat")}</a>
<div class="bar"><a href="tel:+919042535499">${ico("phone")}${lang === "ta" ? "அழைக்க" : "Call"}</a><a data-wa="Hello, I would like to book a cab." href="${wa("Hello, I would like to book a cab.")}">${ico("chat")}WhatsApp</a><a href="${bookHref}">${ico("calendar")}${lang === "ta" ? "பதிவு" : "Book now"}</a></div>
${["tariff.js", "data/places.js", "data/distances.js", "route.js", "quote-pdf.js", "app.js"].filter((f) => hasForm || f === "tariff.js" || f === "app.js").map((f) => `<script src="${r}${f}"></script>`).join("\n")}
</body>
</html>
`;
}

module.exports = { LIVE, SITE, star, rupees, plural, esc, wa, place, taxiUrl, nights, ico, picture, bookingForm, page, PACKAGES, VEHICLES, bestOutstation, CATEGORIES, PLACES, TOURS };
