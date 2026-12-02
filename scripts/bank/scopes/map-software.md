# Scope: Name a map app or GIS program

id: map-software · by: claude (draft: the owner may veto any line)

A named piece of software whose main job is to show, make, analyze or navigate geographic data: consumer map and navigation apps, desktop and web GIS, spatial databases and servers, tile and rendering tools, geodata libraries, and the mapping engines and projects behind them. It counts on any platform and from any era, open source or proprietary, down to historical systems such as GRASS or MapInfo. The program or project is named by the way people say it (QGIS, PostGIS, OpenStreetMap), not by its API calls, file formats or one-off map files.

## Sub-kinds
- consumer map and navigation apps: Google Maps, Apple Maps, Waze, OsmAnd, Organic Maps, HERE WeGo, Citymapper, Maps.me
- desktop GIS: QGIS, ArcGIS Pro, ArcMap, GRASS GIS, gvSIG, MapInfo Pro, uDig, SAGA GIS, Global Mapper, Manifold
- web mapping and GIS servers: GeoServer, MapServer, ArcGIS Online, CARTO, Mapbox, MapProxy, Mapnik-based servers
- spatial databases and engines: PostGIS, SpatiaLite, Oracle Spatial, GeoMesa, H3, S2 Geometry, Tile38
- geodata libraries and toolkits: GDAL/OGR, GEOS, PROJ, Shapely, GeoPandas, Turf.js, JTS, GeoTools, Fiona
- web map client libraries: Leaflet, OpenLayers, MapLibre GL, Cesium, deck.gl, Mapbox GL JS
- tile and rendering tools: Mapnik, Tippecanoe, TileMill, Maperitive, Tilemaker, Tegola, Martin
- virtual globes and earth viewers: Google Earth, NASA World Wind, Marble, Cesium, Celestia (terrestrial mode excluded)
- data projects and map platforms: OpenStreetMap, Natural Earth, Overture Maps, JOSM, iD editor
- remote sensing and field tools: ENVI, SNAP, Google Earth Engine, QField, Avenza Maps, Garmin BaseCamp

## In
- Any program, library, server or project whose main purpose is geographic: display, editing, analysis, routing, geocoding, tiling or collection.
- Routing and geocoding engines: OSRM, Valhalla, GraphHopper, Nominatim, Pelias, OpenTripPlanner.
- Dedicated navigation software on devices: Garmin, TomTom, Sygic, CoPilot, in-car systems like Waze Auto.
- Historical and legacy GIS: Arc/INFO, GRASS, Map Overlay and Statistical System, SYMAP, Intergraph MGE, Microstation Geographics.
- Named algorithms or index designs that are software projects in their own right (H3, S2, Geohash as a named system), per the instruction to accept named designs and primitives.
- A product by its program name or its project name when that is how people say it (QGIS, Mapnik, OpenStreetMap).

## Out
- Map data files, formats and standards on their own: shapefile, GeoJSON, KML, GeoTIFF, WMS, MBTiles. The software that reads them counts.
- Individual maps, datasets or layers: a county parcel map, the USGS DEM, a single Tile layer, a Strava heatmap.
- General apps with a minor map feature: Yelp, Uber, Instagram, weather apps, Airbnb.
- General-purpose graphics, charting or CAD programs: Photoshop, AutoCAD, matplotlib, Tableau (unless used as its own GIS product, e.g. AutoCAD Map 3D).
- Raw hardware and services: GPS receivers, satellites, the GPS system, Starlink; a Garmin device itself, as opposed to its software.
- API calls, config symbols and one-off instances: gdal_translate, ogr2ogr, ST_Buffer, a QGIS plugin's single function.
- Plugins and extensions that are minor add-ons to a larger tool, unless widely named as their own project (e.g. the QGIS plugin Processing is out; Mapbox GL Draw is out).
- Fictional or game maps: Minecraft maps, Google Maps-style in-game UIs.
- Pure astronomy or planetarium software with no terrestrial mapping: Stellarium, Celestia.

## Examples
- off-by-one: Google Maps, QGIS, OpenStreetMap, Waze, Google Earth
- npe: ArcGIS, PostGIS, Leaflet, GDAL, Apple Maps, GeoServer
- leak: Mapbox, OpenLayers, GRASS GIS, OSRM, Mapnik, MapInfo
- race: Valhalla, Tippecanoe, H3, GeoPandas, Cesium, Nominatim
- heisenbug: SYMAP, Tile38, Maperitive, MapProxy, uDig, Intergraph MGE
