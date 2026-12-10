# WorldAtlas — HTML / CSS / JavaScript

A responsive geography exploration website built with vanilla HTML, CSS and JavaScript.

## Run it
Because browser security rules can block data fetching from a file opened directly, run it through a local web server:

- VS Code: install/use Live Server and open `index.html`
- Python: from this folder run `python -m http.server 8000`, then visit `http://localhost:8000`
- Any static hosting provider can host the folder as-is

## Working features
- Responsive navigation, dark/light theme toggle
- Country search by common name, official name, capital, region and subregion
- Country directory with region filtering, sorting and pagination
- Country profile modal with capital, population, area, languages, currencies, time zones, coordinates, landlocked status and borders
- Featured country and random country action
- Seven continent exploration cards filter the country directory
- 3D Earth globe with drag rotation, auto-rotation toggle, zoom in/out and reset view
- Interactive Leaflet map with country-center markers and street / terrain tile layer switch
- Country comparison using live dataset fields
- Geography quiz with scoring, feedback and restart
- Island and archipelago starter explorer cards
- Export country records to CSV and JSON
- Data source links and OpenStreetMap attribution

## Data and external libraries
- Country data: REST Countries v3.1 — https://restcountries.com/
- 3D globe: Globe.gl — https://globe.gl/ (loaded from CDN)
- Interactive map: Leaflet — https://leafletjs.com/ (loaded from CDN)
- Standard map tiles: OpenStreetMap — https://www.openstreetmap.org/copyright
- Terrain tiles: OpenTopoMap — https://opentopomap.org/
- Geographical data reference: Natural Earth — https://www.naturalearthdata.com/
- Font: Google Fonts DM Sans and Manrope

The website needs an internet connection to load APIs, libraries, map tiles, globe imagery and fonts. Country statistics depend on the external dataset and should be checked against official sources for academic, legal, political or professional use. Island/territory cards are an editorial starter list, not a complete authoritative inventory of every island.
