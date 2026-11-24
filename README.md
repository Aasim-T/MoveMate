# MoveMate AI

A responsive Next.js App Router implementation of the MoveMate AI Figma prototype.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The root opens the AI assistant screen linked in the request. Use `/welcome` to start the guided demo or `/home` to compare the three sample lifestyles.

Open `/explore` to browse Chennai sample places on an illustrated map. The map supports category filters, place selection, and zoom. Place and category selections can be shared using the current URL.

## Production build

```sh
npm run build
npm start
```

## Project layout

- `app/screens.jsx` contains the dashboard and city-guide screens.
- `app/onboarding.jsx` contains welcome and guided setup.
- `app/content.js` contains the sample profiles, listings, and budget data.
- `app/globals.css` contains the desktop and mobile styles.

Persona selection is carried in the URL. The assistant, account, listings, budget, and emergency call UI demonstrate the Figma flows using sample content.

## Map artwork

`public/chennai-explore-map.webp` was generated with built-in ImageGen. The artwork and pin positions are illustrative. Guide pages contain the sample listing details.

<details>
<summary>ImageGen prompt</summary>

Use case: ui-mockup, background asset only. Generate a high-resolution widescreen, straight overhead, flat vector-style illustrative street map inspired by Chennai, India, for a MoveMate city explorer. Fill the entire frame edge to edge with fine, natural road detail. Warm ivory city blocks, hairline off-white streets, gentle sage park parcels, blue-gray river, soft mint-blue Bay of Bengal coast running along the rightmost 15 percent. Include a wide west-to-east bend of the Adyar River in the lower middle third, gridded urban streets merging into more organic neighbourhood streets west of the coast and a few larger olive-green park parcels south of the river. Generate low-contrast map tiles that can sit below dark green HTML pins and controls. The user's attached dispatch dashboard is mood and cartography reference only. Produce the map artwork alone with no text, symbols, pins, routes, controls, interface, boundary frame, perspective, horizon, or watermarks. This is a schematic artwork backdrop and does not represent live or navigable map data. Wide landscape composition around 16:9.

</details>
