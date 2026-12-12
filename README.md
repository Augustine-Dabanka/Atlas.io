# Atlas.io — Ocean Blue redesign foundation

A responsive, multi-page geography platform built with HTML, CSS and vanilla JavaScript. This is a separate redesign branch and does not replace the current production homepage.

## Pages

- `index.html` — mission-led homepage and discovery paths
- `explore.html` — interactive Earth globe and layer controls
- `countries.html` — searchable, filterable country directory
- `country.html?code=GHA` — reusable country profile template
- `continents.html` — seven-continent directory
- `islands.html` — island-country starter directory
- `maps.html` — map room with provider attribution
- `geography.html` — physical geography topics
- `compare.html` — country comparison
- `quiz.html` — interactive geography quiz
- `sources.html` — datasets, image and map licensing notes
- `about.html` — project mission and principles
- `contribute.html` — moderated community contribution workflow

## Run locally

Serve this folder with any static web server. For example: `python -m http.server 8000` and open `http://localhost:8000`. An internet connection is needed for the external datasets, libraries, fonts, NASA image API and map tiles.

## Image policy

The editorial image gallery uses the NASA Image and Video Library API (`https://images-api.nasa.gov`). NASA imagery is generally reusable under NASA media guidelines, but individual records can include third-party material or restrictions. The UI displays item title, credit information and a link to the original NASA source record. Do not assume every NASA-hosted asset is public domain: inspect each record before production/commercial use. NASA logos and insignia are not used.

Guidance: https://www.nasa.gov/nasa-brand-center/images-and-media/

## Data and map sources

- Country records: REST Countries v3.1 — https://restcountries.com/
- Geographic reference data: Natural Earth — https://www.naturalearthdata.com/ (public domain)
- Map tiles: CARTO basemaps and OpenTopoMap. These are not public-domain imagery; attribution is shown in the map view and provider terms apply.
- Map library: Leaflet — https://leafletjs.com/
- Globe library: Globe.gl — https://globe.gl/
- Planetary textures: Solar System Scope — https://www.solarsystemscope.com/textures/ (CC BY 4.0; attribution required)
- Country profile photography: Wikimedia Commons API; image-level source and licence metadata are displayed when available.
- Icons: Lucide — https://lucide.dev/

## Current implementation limits

- Country reference records are sourced from the open mledoze/countries dataset (no API key required), normalized for the site and cached per browser session. Changing statistics remain reference values, not live census data.
- The initial islands directory is explicitly a curated starter list, not a complete inventory of all islands and territories.
- Community contributions are submitted through GitHub issue forms and reviewed before manual inclusion. No API key or repository write access is required, but contributors need a GitHub account.
- Natural Earth country boundary geometry is loaded at 1:110m, 1:50m and 1:10m scales as users zoom. Country borders are rendered on the 3D globe and map room. Time-zone polygons, elevation, hydrology and major-city overlays still require dedicated datasets; the UI must not imply those layers are complete.
- Zooming out transitions Earth into a progressively darker deep-space view. The same globe can load global surface maps for Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and the Moon. These are global texture maps, not high-resolution spacecraft terrain tiles or a physically scaled solar-system simulation.
- Satellite basemap mode uses Esri World Imagery with provider attribution; provider terms apply.
- Country boundary geometry, disputed borders and territory status require source-specific data and editorial treatment.

## UX and performance refinements

- Hybrid design direction: cinematic homepage and immersive exploration layouts, with compact, information-dense country profiles, map controls and reference pages.
- Terafab-inspired motion language: restrained scroll reveals, gentle image settling, cross-page transitions and a reading progress indicator on the homepage. Motion respects reduced-motion preferences.

- Compact dropdown navigation groups related pages and remains keyboard-accessible.
- The intrusive splash and first-visit welcome modal have been removed. Theme changes are immediate rather than using blanket transitions. Enhancement styles are bundled into the primary stylesheet to prevent the late old-layout flash.
- Country and editorial images use lazy loading and asynchronous decoding.
- The quiz includes a larger randomized question bank.

## Quality principles

Dark gold, red, blue and ice palette, reusable Lucide icons, no emoji UI, responsive layouts, no text overflow, semantic HTML, keyboard-friendly controls, reduced-motion support, source transparency and no invented data.

- `country-history.html` — country timelines, historical stories, interactive map, comparison and quizzes (`country-history.css` / `country-history.js`).
