# Atlas.io source and reuse register

| Resource | Use | Licence / reuse note | Required treatment |
|---|---|---|---|
| NASA Image and Video Library | Earth, space, land and ocean editorial photographs | NASA media is generally reusable, but individual records may contain third-party restrictions | Show record-level credit and link; inspect item metadata; do not use NASA insignia |
| Natural Earth | Country boundaries at 1:110m, 1:50m and 1:10m for globe and map overlays | Public domain | Identify scale and boundary caveats; geometry is not a legal delimitation |
| mledoze/countries | Country reference records | Openly published GitHub dataset; changing values are reference data | Identify source; verify critical statistics with primary sources |
| CARTO basemaps | Dark/light map tiles | Provider terms apply; not public domain | Keep attribution visible and review production terms |
| OpenTopoMap | Terrain map tiles | Attribution and provider terms apply; not public domain | Display required attribution |
| OpenStreetMap contributors | Underlying map data where applicable | ODbL | Include copyright/attribution notice |

NASA media guidance: https://www.nasa.gov/nasa-brand-center/images-and-media/
NASA Image API: https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf
Natural Earth: https://www.naturalearthdata.com/about/terms-of-use/

| Esri World Imagery | Optional satellite basemap | Provider terms apply | Display Esri imagery attribution in map interface |
| Unsplash | Supplementary landscape and coastline photography | Unsplash License | Identify imagery separately from NASA media |

Additional implementation notes: see ATLAS-DATA-NOTES.md.


## Planetary surface textures
Solar System Scope planetary equirectangular textures power the selectable planetary globes. Source: https://www.solarsystemscope.com/textures/. Distributed under Creative Commons Attribution 4.0 International (CC BY 4.0); attribution is displayed in the Explore interface. These are visual surface maps, not precision elevation products.

## Country photography
Country profile images are discovered from Wikimedia Commons. Each image links to its original source page and displays creator/licence metadata when available. Every file retains its own licence requirements.

## Physical geography overlays
Natural Earth 1:50m rivers and lake centerlines and lakes/reservoirs GeoJSON, public domain: https://www.naturalearthdata.com/downloads/50m-physical-vectors/ . Rendered as generalized reference layers; coverage and detail are cartographic, not exhaustive hydrography.

## Terrain and mountain reference layers
Esri World Hillshade MapServer tiles: https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer — provider terms apply; credit Esri in the map interface. Natural Earth 1:50m geography region point features are filtered for mountain/peak/volcano/range keywords for a generalized geographic reference; public domain, not an exhaustive mountain inventory.
