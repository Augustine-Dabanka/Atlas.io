# WorldAtlas V2 — Ocean Blue redesign foundation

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
- Icons: Lucide — https://lucide.dev/

## Current implementation limits

- Country facts are loaded from REST Countries and inherit its coverage and update cadence. They are not an authoritative legal/political source.
- The initial islands directory is explicitly a curated starter list, not a complete inventory of all islands and territories.
- Globe layer toggles currently provide the interaction framework and user feedback; borders, timezone polygons, elevation, hydrology and city overlays still require dedicated geographic datasets and integration. The UI must not imply these overlays are already rendered.
- Zooming out reveals a styled solar-system transition panel. Full 3D planetary navigation is a later engineering milestone, not claimed complete in this foundation.
- Satellite basemap mode is not connected yet.
- Country boundary geometry, disputed borders and territory status require source-specific data and editorial treatment.

## Quality principles

Consistent Ocean Blue palette (`#002B4C`, `#C0EBFF`, `#F59E71`), reusable Lucide icons, no emoji UI, responsive layouts, no text overflow, semantic HTML, keyboard-friendly controls, reduced-motion support, source transparency and no invented data.
