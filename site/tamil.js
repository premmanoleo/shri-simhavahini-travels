/* Tamil page. Draft wording: a Tamil reader must check it before launch. */
const NAMES = { madurai: "மதுரை", rameswaram: "ராமேஸ்வரம்", palani: "பழனி", tirupati: "திருப்பதி", tiruvannamalai: "திருவண்ணாமலை", srirangam: "ஸ்ரீரங்கம்", guruvayoor: "குருவாயூர்", kumbakonam: "கும்பகோணம்", ooty: "ஊட்டி", kotagiri: "கோத்தகிரி", kodaikanal: "கொடைக்கானல்", munnar: "மூணாறு", valparai: "வால்பாறை", madikeri: "மடிக்கேரி", alleppey: "ஆலப்புழா", mysore: "மைசூரு", wayanad: "வயநாடு", pondicherry: "புதுச்சேரி", athirappilly: "அதிரப்பள்ளி", topslip: "டாப்சிலிப்", mudumalai: "முதுமலை", thekkady: "தேக்கடி", thanjavur: "தஞ்சாவூர்", mahabalipuram: "மாமல்லபுரம்", hampi: "ஹம்பி", chettinad: "செட்டிநாடு", kochi: "கொச்சி", varkala: "வர்க்கலா", kovalam: "கோவளம்", kanyakumari: "கன்னியாகுமரி", goa: "கோவா" };
const CATS = { spiritual: "ஆன்மிகப் பயணங்கள்", hills: "மலைவாசஸ்தலங்கள்", family: "குடும்பச் சுற்றுலா", nature: "இயற்கையும் சாகசமும்", heritage: "பாரம்பரியச் சுற்றுலா", beach: "கடற்கரை விடுமுறை" };
const CARS = { sedan: "செடான்", mpv: "எம்.பி.வி", suv: "எஸ்.யு.வி", travellerOrdinary: "டிராவலர் (சாதாரண)", travellerPremium: "டிராவலர் (பிரீமியம்)" };
const HELLO = "வணக்கம், எனக்கு ஒரு கார் பதிவு செய்ய வேண்டும்.";
module.exports = {
  title: "ஸ்ரீ சிம்மவாகினி டிராவல்ஸ் | கோயம்புத்தூர் டாக்ஸி மற்றும் சுற்றுலா",
  desc: "கோயம்புத்தூரிலிருந்து வெளியூர், உள்ளூர் மற்றும் விமான நிலைய டாக்ஸி சேவை. ஓட்டுநருடன் கார். வாட்ஸ்அப்பில் பதிவு செய்யுங்கள்.",
  body: ({ star, wa, esc, ico, picture, rupees, from, tourKm, TOURS, CATEGORIES, PLACES, taxiUrl, VEHICLES, PACKAGES }) => `<section class="banner">${picture("hero", "../", { small: false, lazy: false })}<div class="wrap"><h1>ஒவ்வொரு மைலும் ஓர் இனிய நினைவு</h1><p>கோயம்புத்தூரிலிருந்து தென்னிந்தியா முழுவதும் ஓட்டுநருடன் கார் சேவை.</p>
<div class="acts"><a class="btn btn-gold" data-wa href="${esc(wa(HELLO))}">வாட்ஸ்அப்பில் பதிவு செய்ய</a><a class="btn btn-ghost" href="tel:+919042535499">90425 35499</a></div></div></section>
<p class="wrap fine note">இந்தத் தமிழ்ப் பக்கம் ஒரு முன்வரைவு. சரிபார்த்த பிறகு இறுதி செய்யப்படும் ${star}</p>
<section class="block ivory"><div class="wrap split"><h2>எங்கள் சேவைகள்</h2><ul class="services">
<li>${ico("road")}<div><h3>வெளியூர் பயணம்</h3><p>சென்று திரும்பும் பயணம். காரும் ஓட்டுநரும் பயணம் முழுவதும் உங்களுடன் இருப்பார்கள்.</p></div></li>
<li>${ico("arrow")}<div><h3>ஒரு வழிப் பயணம்</h3><p>செல்லும் தூரத்திற்கு மட்டும் கி.மீ. கணக்கில் கட்டணம்.</p></div></li>
<li>${ico("clock")}<div><h3>உள்ளூர் வாடகை</h3><p>4, 6, 8 அல்லது 10 மணி நேரத்திற்கு கார்.</p></div></li>
<li>${ico("plane")}<div><h3>விமான நிலைய டாக்ஸி</h3><p>கோயம்புத்தூர் விமான நிலையத்திற்குச் செல்லவும் அங்கிருந்து வரவும்.</p></div></li></ul></div></section>
<section class="block"><div class="wrap"><h2>சுற்றுலாத் தலங்கள்</h2><p class="lead">ஊரின் பெயரைத் தொட்டால் தூரம், திட்டம் மற்றும் கட்டணத்தை ஆங்கிலத்தில் காணலாம்.</p><div class="cats">${CATEGORIES.map((c) => `<article class="cat"><a href="../destinations.html#${c.id}">${picture(c.photo, "../")}<h3>${CATS[c.id]}</h3></a><p>${PLACES.filter((p) => p.cat === c.id).map((p) => `<a href="../${taxiUrl(p.id)}">${NAMES[p.id]}</a>`).join(", ")}</p></article>`).join("\n")}</div></div></section>
<section class="block ivory"><div class="wrap prose"><h2>வெளியூர் கட்டணம்</h2><table class="fares"><thead><tr><th scope="col">வாகனம்</th><th scope="col">ஒரு நாள் (300 கி.மீ.)</th><th scope="col">கூடுதல் கி.மீ.</th></tr></thead><tbody>${Object.keys(VEHICLES).map((id) => { const r = PACKAGES.out300.rates[id]; return `<tr><th scope="row">${CARS[id]}</th><td>${rupees(r.base)}${r.tbc ? star : ""}</td><td>${rupees(r.km)}${r.tbc ? star : ""}</td></tr>`; }).join("")}</tbody></table>
<p class="fine">ஓட்டுநர் படி ${star} மற்றும் 5% ஜி.எஸ்.டி. தனி. சுங்கக் கட்டணம், பார்க்கிங், மாநில அனுமதிக் கட்டணம் ஆகியவையும் தனி.</p>
<div class="acts"><a class="btn btn-go" href="../index.html#book">கட்டணத்தைக் கணக்கிட (ஆங்கிலம்)</a><a class="btn btn-line" data-wa href="${esc(wa(HELLO))}">வாட்ஸ்அப்பில் கேட்க</a></div></div></section>`,
};
