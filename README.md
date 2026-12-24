# Shri Simhavahini Travels website

A static website hosted on GitHub Pages. The pages are built by a small script, so shared parts stay the same everywhere.

**After any change, run `node build.js`.** Do not edit the `.html` files by hand: the script writes over them.

| To change | Edit |
|---|---|
| Rates, vehicles, WhatsApp number | `tariff.js` |
| Destinations, distances from Coimbatore, trip plans, tour packages | `data/places.js` |
| Home page, service pages, policies, FAQs, fleet details, reviews | `build.js` |
| Header, footer, booking form | `site/parts.js` |
| Tamil page | `site/tamil.js` |
| Colours and layout | `styles.css` |
| Booking box behaviour | `app.js`, `route.js` (distances), `quote-pdf.js` (PDF estimate) |
| Photos | `images/places/<id>.webp` and `<id>-s.webp`, with credits in `data/photos.json` |
| Vehicle drawings | `art/` then `python art/render.py` (needs Microsoft Edge and Pillow) |

Checks: `node --test tests/*.test.js`

## Before going live

Every red star (✱) on the site marks something to confirm.

1. Replace each starred item with the confirmed detail and remove its star (`tbc: true` in `tariff.js`, `${star}` in the other files).
2. Get both policies approved, and the Tamil page checked by a Tamil reader.
3. Add real customer reviews to `REVIEWS` in `build.js`. The section stays hidden while the list is empty.
4. Replace the vehicle drawings with real photos of the cars.
5. In `site/parts.js`, set `SITE` to the final domain and `LIVE` to `true`. This removes the preview notice and lets Google list the site.
6. Optional: add the Google Analytics id to `GA` in `site/parts.js`, and update the privacy policy to say so.
