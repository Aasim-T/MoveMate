# MoveMate AI

A Next.js App Router app with a personalized Bengaluru city guide and the original Chennai Figma demo.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/welcome and choose **Plan my Bengaluru move**, or go directly to `/plan`. **Use sample profile** fills the PRD's Chennai-to-Bengaluru example. Submit it to see the categorized guide, sourced locations and three-day settling plan.

The root still opens the original Chennai assistant, and `/home` compares the sample lifestyles.

Open `/explore` to browse Chennai sample places on an illustrated map. The map supports category filters, place selection, and zoom. Place and category selections can be shared using the current URL.

## Gemini configuration

The guide works with the local curated catalog by default. To enable Gemini ranking, copy `.env.example` to `.env.local`, set `GEMINI_API_KEY` on the server and restart Next.js. You can override `GEMINI_MODEL` if your project uses a different supported model.

Only the validated preference selections and budget are sent to Gemini. The server accepts candidate IDs from Gemini and uses the local catalog for names, addresses and descriptions. The endpoint returns a curated guide when Gemini is unconfigured, times out, or returns invalid output. Verified listings include source links and a date checked. The planner distinguishes general categories from specific listings.

## API

`POST /api/recommendations` accepts an `application/json` body of up to 4 KiB:

```json
{
  "originCity": "Chennai",
  "destinationCity": "Bengaluru",
  "reason": "college",
  "monthlyBudget": 20000,
  "foodPreferences": ["south-indian", "non-vegetarian"],
  "transportPreferences": ["bus", "metro"],
  "interests": ["parks", "cafes", "sports"]
}
```

The response includes `destination`, `personalization`, `food`, `places`, `transport`, `essential_services`, and `settling_plan`. Validation errors return HTTP 422 with a `fields` object. Malformed JSON, oversized bodies and unsupported content types return 400, 413 and 415 respectively.

Allowed preference values live in `lib/movemate/profile.mjs`. Results are generated per request and are held in the planner until the page is refreshed or left. The catalog requires no database.

## Production build

```sh
npm run build
npm start
```

Run `npm test` for profile validation, recommendation ranking, itinerary references, and simulated Gemini success and failures.

## Project layout

- `app/screens.jsx` contains the dashboard and city-guide screens.
- `app/onboarding.jsx` contains welcome and guided setup.
- `app/content.js` contains the sample profiles, listings, and budget data.
- `app/globals.css` contains the desktop and mobile styles.
- `app/plan/` contains the Bengaluru onboarding form and guide.
- `app/api/recommendations/route.js` handles recommendation requests.
- `lib/movemate/` contains the Bengaluru catalog, validation, ranking and Gemini integration.

Persona selection is carried in the URL. The assistant, account, listings, budget, and emergency call UI demonstrate the Figma flows using sample content.

## Map artwork

`public/chennai-explore-map.webp` was generated with built-in ImageGen. The artwork and pin positions are illustrative. Guide pages contain the sample listing details.

<details>
<summary>ImageGen prompt</summary>

Use case: ui-mockup, background asset only. Generate a high-resolution widescreen, straight overhead, flat vector-style illustrative street map inspired by Chennai, India, for a MoveMate city explorer. Fill the entire frame edge to edge with fine, natural road detail. Warm ivory city blocks, hairline off-white streets, gentle sage park parcels, blue-gray river, soft mint-blue Bay of Bengal coast running along the rightmost 15 percent. Include a wide west-to-east bend of the Adyar River in the lower middle third, gridded urban streets merging into more organic neighbourhood streets west of the coast and a few larger olive-green park parcels south of the river. Generate low-contrast map tiles that can sit below dark green HTML pins and controls. The user's attached dispatch dashboard is mood and cartography reference only. Produce the map artwork alone with no text, symbols, pins, routes, controls, interface, boundary frame, perspective, horizon, or watermarks. This is a schematic artwork backdrop and does not represent live or navigable map data. Wide landscape composition around 16:9.

</details>
