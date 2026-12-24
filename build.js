/* Builds every page of the site. Run: node build.js
   Text for the home and service pages is here, destinations and tours are in data/places.js,
   rates are in tariff.js, and the shared header, footer and booking form are in site/parts.js. */
const fs = require("node:fs");
const path = require("node:path");
const { LIVE, SITE, star, rupees, plural, esc, wa, place, taxiUrl, nights, ico, picture, bookingForm, page, VEHICLES, PACKAGES, bestOutstation, CATEGORIES, PLACES, TOURS } = require("./site/parts.js");
const { tourKm } = require("./route.js");
const CREDITS = JSON.parse(fs.readFileSync(path.join(__dirname, "data/photos.json"), "utf8"));
const TA = require("./site/tamil.js");

const written = [];
function write(file, opts) {
  const full = path.join(__dirname, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, page({ path: file, ...opts }));
  written.push(file);
}
const BUSINESS = { "@type": "TravelAgency", name: "Shri Simhavahini Travels", url: SITE, image: SITE + "images/share.jpg", logo: SITE + "images/icon.svg", telephone: "+91 90425 35499", slogan: "Making Every Mile a Beautiful Memory", address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" }, areaServed: ["Tamil Nadu", "Kerala", "Karnataka", "Puducherry", "Andhra Pradesh"] };
const crumbs = (...items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })) });
const faqSchema = (qs) => ({ "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const faqHtml = (qs) => qs.map(([q, a, tbc], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}${tbc ? " " + star : ""}</p></details>`).join("\n");
const from = (km, days, v = "sedan") => rupees(bestOutstation(v, km, days).q.total);

const placeCard = (p, r) => `<a class="pcard" href="${r}${taxiUrl(p.id)}">${picture(p.id, r)}<span class="pcard-t"><strong>${p.name}</strong><span>${p.about}</span><em>${p.km} km, sedan from ${from(p.km * 2, p.days)}</em></span></a>`;
const tourCard = (t, r, home) => `<article class="tour">${picture(t.photo, r)}<div class="tour-t"><h3>${t.name}</h3><p class="when">${nights(t.days)}</p><p>${t.route}</p>
  <p class="cost">Sedan from <strong>${from(tourKm(t), t.days)}</strong></p>
  <div class="acts"><a class="btn btn-line" href="${r}tour-packages.html#${t.id}">See the plan</a><a class="btn btn-go" href="${home ? "#book" : `${r}index.html?tour=${t.id}#book`}"${home ? ` data-tour="${t.id}"` : ""}>Book</a></div></div></article>`;
/* Fare for each vehicle. Traveller rates and the driver allowance are still to be confirmed. */
const fareTable = (km, days) => `<table class="fares"><thead><tr><th scope="col">Vehicle</th><th scope="col">Seats</th><th scope="col">Estimated fare</th></tr></thead><tbody>${Object.entries(VEHICLES).map(([id, v]) => { const { q } = bestOutstation(id, km, days); return `<tr><th scope="row">${v.name}</th><td>${v.seats}</td><td>${rupees(q.total)}${q.tbc ? star : ""}</td></tr>`; }).join("")}</tbody></table>
<p class="fine">For ${plural(days, "day")} and about ${km} km in all, with driver allowance ${star} and 5% GST. Tolls, parking and inter-state permits are extra.</p>`;

/* Vehicles. Models, luggage and features are examples until confirmed. */
const FLEET = {
  sedan: ["Maruti Dzire or similar", "4 passengers", "2 medium bags", "City runs, airport drops and small families."],
  mpv: ["Maruti Ertiga or similar", "6 passengers", "2 to 3 bags", "Families who want a third row or extra luggage space."],
  suv: ["Toyota Innova Crysta or similar", "7 passengers", "3 to 4 bags", "Family holidays, spiritual tours and long-distance journeys."],
  travellerOrdinary: ["Force Traveller or similar", "12 passengers", "8 to 10 bags", "Group outings, weddings and temple tours."],
  travellerPremium: ["Force Traveller with pushback seats or similar", "12 passengers", "8 to 10 bags", "Longer group tours in more comfort."],
};
const carCard = ([id, [model, seats, bags, good]], r, home) => `<article class="car"><img src="${r}images/${id}.webp" alt="Illustration of a ${VEHICLES[id].name}" width="900" height="560" loading="lazy">
  <div class="car-t"><h3>${VEHICLES[id].name}</h3><p class="model">${model} ${star}</p>
  <ul class="specs"><li>${ico("people")}${seats}</li><li>${ico("bag")}${bags} ${star}</li><li>${ico("snow")}AC</li></ul>
  <p>${good}</p>
  <p class="cost">Outstation <strong>${rupees(PACKAGES.out300.rates[id].base)}</strong> a day, 300 km included${PACKAGES.out300.rates[id].tbc ? " " + star : ""}</p>
  <div class="acts"><a class="btn btn-line" href="${home ? "" : r + "index.html"}#tariff"${home ? ` data-tariff="${id}"` : ""}>View tariff</a><a class="btn btn-go" data-wa href="${esc(wa(`Hello Shri Simhavahini Travels, I would like to book a ${VEHICLES[id].name}.`))}">Book via WhatsApp</a></div></div></article>`;

/* Real customer reviews go here, for example { text: "...", name: "...", from: "Coimbatore", stars: 5 }.
   The section stays off the site until there is at least one. */
const REVIEWS = [];
const reviews = REVIEWS.length ? `<section class="block ivory" id="reviews"><div class="wrap"><h2>What customers say about Shri Simhavahini Travels</h2><div class="revs">${REVIEWS.map((v) => `<figure class="review"><p class="stars" aria-label="${v.stars} out of 5">${"★".repeat(v.stars)}</p><blockquote>${esc(v.text)}</blockquote><figcaption>${esc(v.name)}, ${esc(v.from)}</figcaption></figure>`).join("")}</div></div></section>` : "";

const FAQS = [
  ["What is included in the price, and what is extra?", "The estimate covers the car, driver, the km shown, driver allowance and 5% GST. Parking, tolls and inter-state permits are paid at actuals."],
  ["Are hotels and food included in tour packages?", "No. Package fares cover the vehicle, driver and fuel. Hotels, food and entry tickets are extra.", true],
  ["When will I get the car and driver details?", "We send the driver's name, phone number and vehicle number on WhatsApp at least 2 hours before pickup.", true],
  ["How early should I book?", "4 hours ahead for local trips and one day ahead for outstation trips. Call us for anything sooner.", true],
  ["Do I need to pay an advance?", "We take 20% to confirm an outstation booking, and the rest at the end of the trip.", true],
  ["Can I drive the car myself?", "No. All our cars come with a driver."],
];

/* Home */
const home = `<section class="hero">
  ${picture("hero", "", { small: false, lazy: false })}
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1>Making Every Mile a Beautiful Memory</h1>
      <p>Private cars with a driver, from Coimbatore to temple towns, hills and beaches across South India.</p>
      <div class="acts"><a class="btn btn-gold" href="#book">Book your cab</a><a class="btn btn-ghost" href="#destinations">Explore destinations</a></div>
    </div>
    ${bookingForm("")}
  </div>
</section>

<section class="trust"><ul class="wrap">
  <li>${ico("shield")}<div><h2>Safety first</h2><p>A driver with every car, and no self-drive</p></div></li>
  <li>${ico("car")}<div><h2>Comfortable travel</h2><p>AC cars for 4 to 12 passengers</p></div></li>
  <li>${ico("bill")}<div><h2>Transparent pricing</h2><p>Every charge shown before you book</p></div></li>
</ul></section>

<section class="block ivory" id="destinations"><div class="wrap">
  <h2>Where would you like to go?</h2>
  <p class="lead">${PLACES.length} destinations from Coimbatore, grouped by the kind of trip you have in mind.</p>
  <div class="cats">${CATEGORIES.map((c) => { const list = PLACES.filter((p) => p.cat === c.id); return `<article class="cat"><a href="destinations.html#${c.id}">${picture(c.photo, "")}<h3>${c.name}</h3></a><p>${list.map((p) => `<a href="${taxiUrl(p.id)}">${p.short}</a>`).join(", ")}</p></article>`; }).join("\n")}</div>
  <a class="btn btn-line center" href="destinations.html">See all ${PLACES.length} destinations</a>
</div></section>

<section class="block green" id="packages"><div class="wrap">
  <h2>Ready-made tour packages</h2>
  <p class="lead">A day-by-day plan, a car and a driver. Hotels, food and tickets are extra ${star}</p>
  <div class="tours">${TOURS.map((t) => tourCard(t, "", true)).join("\n")}</div>
</div></section>

<section class="block" id="services"><div class="wrap split">
  <div><h2>For every kind of trip</h2><p class="lead">Tell us where and when. The car, driver and route are our job.</p></div>
  <ul class="services">
    <li>${ico("road")}<div><h3><a href="outstation-taxi-coimbatore.html">Outstation taxi</a></h3><p>Round trips with as many stops as you like. The car and driver stay with you.</p><button type="button" class="link" data-go="round">Book a round trip</button></div></li>
    <li>${ico("arrow")}<div><h3>One-way drop</h3><p>One pickup, one drop. Pay per km for the distance to your destination.</p><button type="button" class="link" data-go="oneway">Book one way</button></div></li>
    <li>${ico("clock")}<div><h3>Local hourly hire</h3><p>A car for 4, 6, 8 or 10 hours, for functions, shopping, meetings or sightseeing.</p><button type="button" class="link" data-go="local">Book by the hour</button></div></li>
    <li>${ico("plane")}<div><h3><a href="coimbatore-airport-taxi.html">Airport taxi</a></h3><p>Pickup and drop at Coimbatore airport, with a car sized for your luggage.</p><button type="button" class="link" data-go="airport">Book an airport cab</button></div></li>
  </ul>
</div></section>

<section class="block ivory" id="fleet"><div class="wrap">
  <h2>Choose your vehicle</h2>
  <p class="lead">Pictures are illustrations. Models and luggage space are examples ${star}</p>
  <div class="fleet">${Object.entries(FLEET).map((f) => carCard(f, "", true)).join("\n")}</div>
</div></section>

<section class="block" id="tariff"><div class="wrap">
  <h2>Tariff</h2>
  <div class="chips" id="tariff-tabs" role="group" aria-label="Show tariff for"></div>
  <table class="rates"><thead><tr><th scope="col">Package</th><th scope="col">Fare</th><th scope="col">Included</th><th scope="col">Extra km</th><th scope="col">Extra hour</th><th scope="col">Driver allowance ${star}</th></tr></thead><tbody id="tariff-body"></tbody></table>
  <h3 class="terms-h" id="terms">Booking terms</h3>
  <ul class="terms">
    <li>Parking, tolls and inter-state permit charges are extra, at actuals.</li>
    <li>One day means one calendar day, from 00:00 to 24:00.</li>
    <li>Driver allowance is extra if the driver drives after 10 pm or before 6 am ${star}</li>
    <li>Distance and time are counted from our office and back to our office.</li>
    <li>Air-conditioning is switched off on uphill ghat roads and while parked.</li>
  </ul>
</div></section>

<section class="block green" id="about"><div class="wrap split">
  <div><h2>Your travel partner in Coimbatore</h2></div>
  <div class="prose"><p>Shri Simhavahini Travels provides reliable, comfortable travel for local and outstation trips. You speak to Anand Kannan and the team directly, from the first call to the drop home.</p>
  <p>Tell us who is travelling and what they enjoy. We will suggest the route, the right size of car and a pace that suits children and elders ${star}</p>
  <div class="acts"><a class="btn btn-gold" href="tel:+919042535499">Call 90425 35499</a></div></div>
</div></section>
${reviews}
<section class="block" id="faq"><div class="wrap split"><h2>Frequently asked questions</h2><div>${faqHtml(FAQS)}</div></div></section>

<section class="block ivory" id="contact"><div class="wrap split even">
  <div><h2>Plan your journey with us</h2>
  <dl class="ways">
    <div><dt>Call or WhatsApp</dt><dd><a href="tel:+919042535499">90425 35499</a></dd></div>
    <div><dt>Other numbers</dt><dd><a href="tel:+919042535498">90425 35498</a><br><a href="tel:+918760249616">87602 49616</a></dd></div>
    <div><dt>Email</dt><dd>To be added ${star}</dd></div>
    <div><dt>Office</dt><dd>GN Mills, Coimbatore. Full address and map to be added ${star}</dd></div>
  </dl></div>
  <form id="enquiry">
    <label class="f">Your name <input id="e-name" required maxlength="60" autocomplete="name"></label>
    <label class="f">Phone <input id="e-phone" type="tel" required pattern="[0-9+ ]{10,16}" title="Enter a phone number with at least 10 digits" autocomplete="tel"></label>
    <label class="f">Email (optional) <input id="e-email" type="email" maxlength="100" autocomplete="email"></label>
    <label class="f">Message <textarea id="e-msg" rows="4" required maxlength="600" placeholder="Places, dates and number of passengers"></textarea></label>
    <button class="btn btn-go wide" type="submit">Send enquiry on WhatsApp</button>
  </form>
</div></section>`;
const hreflang = `<link rel="alternate" hreflang="en-IN" href="${SITE}">\n<link rel="alternate" hreflang="ta-IN" href="${SITE}ta/">\n`;
write("index.html", { title: "Shri Simhavahini Travels | Cabs and tour packages from Coimbatore", desc: "Travels in Coimbatore for outstation, one-way, local and airport cabs with a driver. Check the fare online for 31 South India destinations and book on WhatsApp.", body: home, alt: hreflang,
  schema: [BUSINESS, faqSchema(FAQS.filter((f) => !f[2]))] });

/* Banner used at the top of inner pages. */
const banner = (photo, r, h1, text, trail) => `<section class="banner">${picture(photo, r, { small: false, lazy: false })}<div class="wrap"><p class="trail"><a href="${r}index.html">Home</a> / ${trail}</p><h1>${h1}</h1><p>${text}</p></div></section>`;

/* All destinations */
write("destinations.html", { title: "Tourist destinations from Coimbatore by cab | Shri Simhavahini Travels", desc: "31 South India destinations from Coimbatore: temples, hill stations, beaches, heritage towns and wildlife, each with distance, trip plan and cab fare.", schema: [crumbs(["Home", ""], ["Destinations", "destinations.html"])],
  body: `${banner("munnar", "", "Tourist destinations", "Pick a place to see its distance, plan and fare from Coimbatore.", "Destinations")}
<div class="jump"><div class="wrap">${CATEGORIES.map((c) => `<a href="#${c.id}">${c.name}</a>`).join("")}</div></div>
${CATEGORIES.map((c, i) => `<section class="block ${i % 2 ? "" : "ivory"}" id="${c.id}"><div class="wrap"><h2>${c.name}</h2><p class="lead">${c.about}</p><div class="pgrid">${PLACES.filter((p) => p.cat === c.id).map((p) => placeCard(p, "")).join("\n")}</div></div></section>`).join("\n")}
<p class="wrap fine note">Distances and fares are approximate ${star} Fares are for a round trip in a sedan with driver allowance and GST.</p>` });

/* One page per destination */
for (const p of PLACES) {
  const r = "../", km = p.km * 2, cat = CATEGORIES.find((c) => c.id === p.cat);
  const near = PLACES.filter((x) => x.cat === p.cat && x.id !== p.id).sort((a, b) => Math.abs(a.km - p.km) - Math.abs(b.km - p.km)).slice(0, 3);
  const sedan = from(km, p.days), c = CREDITS[p.id];
  const qs = [[`How far is ${p.short} from Coimbatore?`, `About ${p.km} km by road, which takes around ${p.hrs} hours one way in normal traffic.`],
    [`What does a Coimbatore to ${p.short} cab cost?`, `A sedan round trip is about ${sedan} for ${plural(p.days, "day")}, with driver allowance and GST. Tolls, parking and permits are extra.`],
    [`When is the best time to visit ${p.short}?`, `${p.best} is usually the most comfortable time.`]];
  write(taxiUrl(p.id), { title: `Coimbatore to ${p.short} taxi: fare, distance and plan | Shri Simhavahini Travels`, desc: `Coimbatore to ${p.short} cab with driver: ${p.km} km, about ${p.hrs} hours. Sedan round trip from ${sedan}. See places to visit, a trip plan and book on WhatsApp.`,
    schema: [crumbs(["Home", ""], ["Destinations", "destinations.html"], [p.short, taxiUrl(p.id)]), { "@type": "Service", name: `Coimbatore to ${p.short} taxi`, serviceType: "Outstation taxi", provider: BUSINESS, areaServed: p.short }, faqSchema(qs)],
    body: `${banner(p.id, r, `Coimbatore to ${p.short} taxi`, p.about, `<a href="${r}destinations.html#${cat.id}">${cat.name}</a> / ${p.short}`)}
<section class="facts"><dl class="wrap"><div>${ico("road")}<dt>Distance</dt><dd>${p.km} km ${star}</dd></div><div>${ico("clock")}<dt>Drive, one way</dt><dd>About ${p.hrs} hours ${star}</dd></div><div>${ico("calendar")}<dt>Suggested trip</dt><dd>${nights(p.days)}</dd></div><div>${ico("sun")}<dt>Best time</dt><dd>${p.best}</dd></div></dl></section>
<div class="wrap detail"><div class="prose">
  <h2>${p.name}</h2><p>${p.intro}</p>
  <h2>Places to see</h2><ul class="see">${p.see.map((s) => `<li>${s}</li>`).join("")}</ul>
  <h2>Suggested plan</h2>${p.plan.length > 1 ? `<ol class="plan">${p.plan.map((d, i) => `<li><strong>Day ${i + 1}</strong> ${d}.</li>`).join("")}</ol>` : `<p>${p.plan[0]}.</p>`}
  <p class="tip"><strong>Good to know</strong> ${p.tip}</p>
  <h2>Cab fare from Coimbatore</h2>${fareTable(km, p.days)}
  <h2>Questions</h2>${faqHtml(qs)}
</div><aside>${bookingForm(r, { to: p.name, title: `Your ${p.short} trip` })}</aside></div>
<section class="block ivory"><div class="wrap"><h2>More ${cat.name.toLowerCase()}</h2><div class="pgrid">${near.map((x) => placeCard(x, r)).join("\n")}</div></div></section>
${c ? `<p class="wrap fine note">Photo: <a href="${esc(c.page)}">${esc(c.by)}</a>, ${esc(c.lic)}, cropped.</p>` : ""}` });
}

/* Tour packages */
write("tour-packages.html", { title: "South India tour packages from Coimbatore | Shri Simhavahini Travels", desc: "Ready-made tour packages from Coimbatore with car and driver: Ooty weekend, Divine Tamil Nadu, Magical Kerala, and Mysore and Coorg, with day plans and fares.", schema: [crumbs(["Home", ""], ["Tour packages", "tour-packages.html"])],
  body: `${banner("alleppey", "", "Tour packages from Coimbatore", "Four popular routes, planned day by day. We can change any of them to suit you.", "Tour packages")}
${TOURS.map((t, i) => `<section class="block ${i % 2 ? "" : "ivory"}" id="${t.id}"><div class="wrap tour-full"><div>${picture(t.photo, "")}</div><div class="prose"><h2>${t.name}</h2><p class="when">${nights(t.days)}. ${t.route}</p>
<ol class="plan">${t.plan.map(([h, d], k) => `<li><strong>Day ${k + 1}: ${h}</strong> ${d}</li>`).join("")}</ol>
${fareTable(tourKm(t), t.days)}<p>Covers vehicle, driver and fuel. Hotels, food, tolls, parking and entry tickets are extra ${star}</p>
<div class="acts"><a class="btn btn-go" href="index.html?tour=${t.id}#book">Book this tour</a><a class="btn btn-line" data-wa href="${esc(wa(`Hello Shri Simhavahini Travels, I am interested in the ${t.name}. Can we change the plan?`))}">Ask for changes</a></div></div></div></section>`).join("\n")}` });

/* Service pages for common searches */
const list = (items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const cards = (ids) => `<div class="pgrid">${ids.map((id) => placeCard(place(id), "")).join("\n")}</div>`;
const rate = (v, k, f = "base") => rupees(PACKAGES[k].rates[v][f]);
const SERVICES = [
  { file: "outstation-taxi-coimbatore.html", photo: "valparai", h1: "Outstation taxi in Coimbatore", short: "Outstation taxi", text: "A car and driver for the whole trip, whether it is one day or one week.", form: { mode: "round" }, desc: "Outstation taxi in Coimbatore with driver. Round trips and one-way drops across Tamil Nadu, Kerala and Karnataka, with the full fare shown before you book.",
    main: `<h2>How the fare works</h2><p>There are two outstation packages, and the calculator picks whichever costs less for your trip.</p>${list([`Short days: ${rate("sedan", "out100")} a day for a sedan with 100 km included, then ${rate("sedan", "out100", "km")} a km`, `Longer days: ${rate("sedan", "out300")} a day for a sedan with 300 km included, then ${rate("sedan", "out300", "km")} a km`, `One-way drop: ${rate("sedan", "oneway", "km")} a km for a sedan`, `Driver allowance is added per day ${star}, along with 5% GST`])}<h2>What you can count on</h2>${list(["The same car and driver stay with you for the round trip", "Add up to five more places to one trip", "A written estimate you can share or save as a PDF"])}`, more: ["Popular outstation trips", ["ooty", "kodaikanal", "munnar", "madurai", "mysore", "kochi"]] },
  { file: "coimbatore-airport-taxi.html", photo: "hero", h1: "Coimbatore airport taxi", short: "Airport taxi", text: "Pickup and drop at Coimbatore International Airport, for one traveller or a group of twelve.", form: { mode: "airport", title: "Airport cab fare" }, desc: "Coimbatore airport taxi with driver for pickups and drops to the city, Tiruppur, Pollachi, Ooty and beyond. Check the fare and book on WhatsApp.",
    main: `<h2>Airport pickups and drops</h2><p>Share your flight number when you book, so the driver can follow any change in arrival time ${star}</p>${list([`Sedan ${rate("sedan", "oneway", "km")} a km, MPV ${rate("mpv", "oneway", "km")} a km, SUV ${rate("suv", "oneway", "km")} a km`, "Choose a larger car if you have more than two big suitcases", "Go straight from the airport to the hills, temples or Kerala"])}<h2>Need a car for the day?</h2><p>Local hire starts at ${rate("sedan", "half")} for 4 hours and 40 km in a sedan.</p>`, more: ["Straight from the airport", ["ooty", "palani", "guruvayoor"]] },
  { file: "innova-suv-rental-coimbatore.html", photo: "munnar", h1: "Innova and SUV rental in Coimbatore", short: "Innova and SUV rental", text: "Room for seven, a third row and luggage space for longer family trips.", form: { mode: "round", car: "suv", title: "SUV fare estimate" }, car: ["suv", "mpv"], desc: "Innova and SUV rental in Coimbatore with driver for family holidays, temple tours and airport transfers. See per-day and per-km rates and book on WhatsApp.",
    main: `<h2>SUV rates</h2><p>We offer a Toyota Innova Crysta or a similar SUV ${star}</p>${list([`Outstation: ${rate("suv", "out300")} a day with 300 km included, then ${rate("suv", "out300", "km")} a km`, `Full day in the city: ${rate("suv", "full")} for 8 hours and 80 km`, `One-way drop: ${rate("suv", "oneway", "km")} a km`, "Always with a driver. We do not offer self-drive"])}`, more: ["Good trips for an SUV", ["munnar", "kodaikanal", "wayanad"]] },
  { file: "tempo-traveller-rental-coimbatore.html", photo: "kanyakumari", h1: "Tempo Traveller rental in Coimbatore", short: "Tempo Traveller rental", text: "One vehicle for the whole group, up to 12 passengers and a driver.", form: { mode: "round", car: "travellerOrdinary", title: "Traveller fare estimate" }, car: ["travellerOrdinary", "travellerPremium"], desc: "Tempo Traveller rental in Coimbatore for group tours, weddings and pilgrimages. 12 seats with driver, ordinary or premium. Get an estimate and book on WhatsApp.",
    main: `<h2>Travel together</h2><p>A Traveller keeps families, friends and wedding guests in one vehicle, and usually costs less per person than several cars.</p>${list([`Ordinary: ${rate("travellerOrdinary", "out300")} a day with 300 km included ${star}`, `Premium with pushback seats: ${rate("travellerPremium", "out300")} a day with 300 km included ${star}`, "Suited to pilgrimages, college trips, weddings and office outings"])}`, more: ["Favourites with groups", ["kanyakumari", "rameswaram", "ooty"]] },
  { file: "spiritual-tours-from-coimbatore.html", photo: "madurai", h1: "Spiritual tours from Coimbatore", short: "Spiritual tours", text: "Temple journeys at a pace that suits elders, with a driver who waits while you pray.", form: { mode: "round", title: "Plan your temple tour" }, desc: "Spiritual tour packages from Coimbatore to Madurai, Rameswaram, Tirupati, Srirangam, Palani, Guruvayoor and Kumbakonam, by car with driver.",
    main: `<h2>Plan around darshan</h2>${list(["Early starts to reach the temple before the crowd", "Several temples in one trip, in the order that saves the most driving", "Seats from a 4-passenger sedan to a 12-passenger Traveller"])}<h2>A ready-made route</h2><p>The <a href="tour-packages.html#divine-tamil-nadu">Divine Tamil Nadu Tour</a> covers Srirangam, Tanjore, Madurai and Palani in 3 days, from ${from(tourKm(TOURS[1]), 3)} in a sedan.</p>`, more: ["Temple towns we visit", PLACES.filter((p) => p.cat === "spiritual").map((p) => p.id)] },
];
for (const s of SERVICES) write(s.file, { title: `${s.h1} | Shri Simhavahini Travels`, desc: s.desc, schema: [crumbs(["Home", ""], [s.short, s.file]), { "@type": "Service", name: s.h1, provider: BUSINESS, areaServed: "Coimbatore" }],
  body: `${banner(s.photo, "", s.h1, s.text, s.short)}
<div class="wrap detail"><div class="prose">${s.main}<p>Prefer to talk? Call <a href="tel:+919042535499">90425 35499</a>.</p></div><aside>${bookingForm("", s.form)}</aside></div>
${s.car ? `<section class="block"><div class="wrap"><h2>The vehicles</h2><div class="fleet two">${s.car.map((id) => carCard([id, FLEET[id]], "", false)).join("\n")}</div></div></section>` : ""}
<section class="block ivory"><div class="wrap"><h2>${s.more[0]}</h2>${cards(s.more[1])}</div></section>` });

/* Policies: drafts for Anand to approve */
const plainPage = (file, title, desc, html) => write(file, { title: `${title} | Shri Simhavahini Travels`, desc, body: `<div class="wrap plain prose"><p class="trail"><a href="index.html">Home</a> / ${title}</p><h1>${title}</h1>${html}</div>` });
plainPage("cancellation-policy.html", "Cancellation and refund policy", "How to cancel or change a cab booking with Shri Simhavahini Travels, and how refunds work.", `<p class="tip"><strong>Draft</strong> These terms are waiting for approval by Shri Simhavahini Travels ${star}</p>
<h2>If you cancel</h2><ul><li>More than 24 hours before pickup: the full advance is refunded ${star}</li><li>Within 24 hours of pickup: the advance is kept to cover the reserved car and driver ${star}</li><li>After the trip has started: you pay for the days and km used, plus the driver allowance ${star}</li></ul>
<h2>If you change the date</h2><p>Tell us at least 24 hours ahead and we will move the booking once at no charge, if a car is available ${star}</p>
<h2>If we cancel</h2><p>If we cannot provide the car, we will offer a similar or larger vehicle at the same fare, or refund your advance in full ${star}</p>
<h2>Bad weather and road closures</h2><p>If a road is closed or officials advise against travel, we will change the route, move the date or refund the unused part ${star}</p>
<h2>Refund time</h2><p>Refunds go back to the original payment method within 7 working days ${star}</p>
<h2>How to cancel</h2><p>Call or WhatsApp <a href="tel:+919042535499">90425 35499</a> with your booking reference.</p>`);
plainPage("privacy-policy.html", "Privacy policy", "What information the Shri Simhavahini Travels website uses, and how to contact us about it.", `<p class="tip"><strong>Draft</strong> This policy is waiting for approval by Shri Simhavahini Travels ${star}</p>
<h2>What this website collects</h2><p>The fare calculator works on your own phone or computer. This website does not store your trip details or phone number.</p>
<h2>When you book or enquire</h2><p>Your details are placed in a WhatsApp message that you review and send yourself. We then use them to plan your trip, share driver details and keep billing records ${star}</p>
<h2>Who sees your details</h2><p>Our office and your driver. We do not sell your details. We share them only where the law requires it ${star}</p>
<h2>Other services</h2><p>WhatsApp messages are handled under WhatsApp's own privacy policy. Fonts on this site load from Google Fonts, and the site is hosted on GitHub Pages, so those services receive your internet address as part of loading the page. ${/* update when analytics is added */ ""}We do not use advertising cookies or visitor analytics at present.</p>
<h2>Your choices</h2><p>To see, correct or delete the details we hold about you, call or WhatsApp <a href="tel:+919042535499">90425 35499</a>.</p>`);
const label = (id) => (id === "hero" ? "Home page banner" : place(id).name);
plainPage("credits.html", "Photo credits", "Photographers and licences for the photos on this website.", `<p>Thank you to the photographers who share their work on Wikimedia Commons. Photos are cropped, resized and slightly brightened in colour, and these edited versions are shared under the same licences. Vehicle pictures and the lion emblem were drawn for this website.</p>
<ul class="credits">${Object.entries(CREDITS).map(([id, c]) => `<li>${label(id)}: <a href="${esc(c.page)}">${esc(c.title.replace(/^File:|\.\w+$/g, "").replace(/_/g, " "))}</a> by ${esc(c.by)}, ${c.licurl ? `<a href="${esc(c.licurl)}">${esc(c.lic)}</a>` : esc(c.lic)}</li>`).join("\n")}</ul>
<p>Road distances are based on data from <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>.</p>`);

/* Tamil page: a draft to be checked by a Tamil reader */
write("ta/index.html", { title: TA.title, desc: TA.desc, lang: "ta", alt: hreflang, body: TA.body({ star, wa, esc, ico, picture, rupees, from, tourKm, TOURS, CATEGORIES, PLACES, taxiUrl, VEHICLES, PACKAGES }) });

fs.writeFileSync(path.join(__dirname, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map((f) => `<url><loc>${SITE}${f.replace(/(^|\/)index\.html$/, "$1")}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(__dirname, "robots.txt"), `User-agent: *\nAllow: /\n${LIVE ? `Sitemap: ${SITE}sitemap.xml\n` : ""}`);
console.log(`${written.length} pages built${LIVE ? "" : " (preview, hidden from Google)"}`);
