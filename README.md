# Shri Simhavahini Travels website

A static website: open `index.html` in a browser, no build step.

- `tariff.js`: rates, vehicles, destinations, WhatsApp number and fare calculation
- `index.html`: page text, business facts, FAQs, phone numbers and booking terms
- `app.js`: booking box, fleet models and sample reviews
- `styles.css`, `images/`, `credits.html`: design, photos and photo licences
- `node --test tests/tariff.test.js`: fare checks

## Before going live

Every red star (✱) on the site marks a filler. In the code, search for `tbc`, `✱` and `star(`.

1. Replace each filler with the confirmed detail and remove its star.
2. Replace all sample reviews in `app.js` with real ones, or remove that section.
3. Add the logo and real vehicle photos. Update `credits.html` if photos change.
4. Remove the preview notice and the `noindex` line in `index.html`.
