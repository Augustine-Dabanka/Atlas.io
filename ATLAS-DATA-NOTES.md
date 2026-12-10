# Atlas refinement and data notes

## Country reference records
WorldAtlas reads the openly published mledoze/countries dataset from GitHub. It is normalized to the fields used by the country directory and cached for the current browser session. No API key or account is required. If the static source is unavailable, the original REST Countries endpoint is still used as a fallback. Population and other changing statistics are reference values, not live census figures.

Dataset: https://github.com/mledoze/countries

## Country boundary geometry
Natural Earth country boundary geometry is loaded at three generalization levels: 1:110m for global context, 1:50m for regional exploration and 1:10m for close inspection. Geometry is public domain, but is a cartographic reference rather than a legal delimitation. Disputed and dependent-territory classifications need editorial context.

Dataset: https://github.com/nvkelso/natural-earth-vector

## Basemaps and imagery
CARTO/OpenStreetMap and OpenTopoMap retain their own attribution and usage terms. The optional Esri World Imagery layer carries Esri tile attribution. Editorial landscape photographs from Unsplash supplement NASA imagery and are identified separately.

## Performance and accessibility
Country and editorial images are lazy-loaded and decoded asynchronously. Boundary geometry is requested only on map/globe pages and upgraded when zoom requires more detail. Theme changes, navigation menus and welcome flow support keyboard operation and reduced-motion preferences. The splash screen is brief and does not gate content.
