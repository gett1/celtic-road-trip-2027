# THE GREAT FAMILY ROAD TRIP
Plan it. Live it. Remember it. — v1.0.0

Static PWA, no dependencies or credentials. Open the GitHub Pages URL online once; subsequent visits can use the service worker cache. Android: install from browser menu; iOS: Safari share / add to home screen. Personal data is stored per origin/device in localStorage. Export JSON before clearing storage; share manually with family. No automatic sync or server data. Photos are local data URLs, limited to 1.5 MB each and overall browser quota. The exported JSON can include sensitive notes; never commit it.

## Maintenance
- index.html/style.css: layout; app.js: UI and calculations; data.js: seed, itinerary, catalog, official links.
- Update data.js for future seed versions; existing state remains untouched. Schema 1; incompatible imports rejected. To apply new original itinerary, export backup first and confirm reset of itinerary only.
- Update cache version in sw.js whenever code changes. Relative URLs support repository subpaths.
- Pages: Settings → Pages → Deploy from branch → main / root.
- Estimates are editable, not quotes. Selected items replace estimated shares; selected hotel values replace the exact group target. Manual values should not duplicate selected commitments/expenses. Currency default is EUR; GBP rate is hypothetical until user enters a verified one.
- Maps are schematic coordinates/straight lines, not road navigation or tile map. External navigation requires connectivity or separately downloaded maps.

## Research record — 2026-12-06
- UK entry: https://www.gov.uk/eta and https://www.gov.uk/guidance/visiting-the-uk-as-an-eu-eea-or-swiss-citizen . Italian visitors ordinarily need passport and ETA even via Ireland/Belfast. Recheck in 2027.
- Ireland: https://www.ireland.com/en-gb/help-and-advice/practical-information/ireland-faqs/
- Tattoo: https://www.edintattoo.co.uk/tickets/tattoo-2027 — confirmed event 6–28 August 2027; tickets advertised on sale. No family-specific availability or price checked.
- Ferry route: https://www.stenaline.co.uk/rail-and-sail/to-britain — Belfast–Cairnryan onward rail/coach exists; specific 2027 schedule/price not verified.
- Day 13: optional Sky Road removed from default because Galway–Connemara–Dublin is lengthy. Day 18 overnight Fort Augustus reduces day 19 driving. All distances and timings approximate, not measured routing.
- Verify live airfare, rental insurance/one-way, accommodation for 5, festival tickets, football schedules, hiking access and ferry schedules. No bookings made.

## Tests
JS syntax checked with Node. Browser automation script included in project notes only if runtime is available. Full device installation and offline behavior must be validated on target devices.

## v1.1
Online map using Leaflet 1.9.4 and OpenStreetMap tiles, with attribution and no bulk downloads. Offline schematic is always available; online map is optional and uses CDN. Verified lodging suggestions are independent from personal data: save individually as a candidate, then enter actual quote before choosing. Dates for Fringe 2027 confirmed 6–30 August (https://www.edfringe.com/plan-your-fringe/plan-your-visit/choosing-shows-and-planning-tips/). 
Tests completed on live project URL: desktop homepage, budget edit and reload, itinerary edit and reload, lodging candidate selection, expense recording. Unit tests: thirteen renderers, baseline totals, hotel/residual, deposit exclusion, flight totals, expense storage. Browser extension logs unrelated to the app. Physical smartphone/PWA installation/offline disconnect not tested yet.

## v1.2 — test and cache revision
Versioned script/style URLs avoid stale static files; service worker requests updates without HTTP-cache reuse. User state remains schema 1 under celtic-roadtrip-v1. Activities' aggregate planned costs inform the attractions estimate; actual activity costs contribute to actual spending (do not double enter those expenses). 
Run `node tests/calculations.cjs` from repository root. Live public UI checks: all 13 sections rendered, desktop width 1363 without document horizontal overflow, budget edited and persisted across reload, itinerary edit persisted, hotel selection, expenses, JSON/CSV downloads, JSON import with confirmation. Physical installation and network-disconnect testing remain pending.

## v1.3 — confirmed 2027 events
- Glasgow Worlds 13–14 Aug: https://www.glasgowlife.org.uk/arts-music-and-culture/world-pipe-band-championships/tickets — Saturday advance general admission £28/person, £1.50 online order, £141.50 for five at adult rates; student concessions possible with proof. Price observed 2026-12-06, no five-seat availability verified. Grade 1 initial allocation sold out; later allocation planned.
- Edinburgh International Festival: https://www.eif.co.uk/ — 6 Aug–4 Sep 2027.
- ETA: https://www.gov.uk/eta/apply — £20 each on 2026-12-06; £100 for five, recheck before departure.

## v1.4 — map visual fix
Scoped atlas SVG styling to direct children so Leaflet SVG markers and attribution retain their intended sizes. Live v1.2 verification: eleven lodging candidates displayed, Leaflet loaded 15 visible tiles and 38 interactive vector paths. Site loaded after version upgrade with pre-existing local state.
Offline worker regression uses simulated network failure: `node tests/offline.cjs` from repo root. This is a logic test, not a physical airplane-mode test.
