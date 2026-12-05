# Scoring: map-software (Name a map app or GIS program)

316 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (2%) | 2 | 0 |
| npe | 25 (8%) | 14 | 0 |
| leak | 58 (18%) | 35 | 0 |
| race | 21 (7%) | 101 | 0 |
| heisenbug | 207 (66%) | 164 | 0 |

Same tier as today: 175/316 (55%).

## Off-by-one (5)

Google Maps 6.3 [166082c 66141q 1f 0s], Google Earth 5.0 [66878c 1039q 6f 0s], Apple Maps 4.7 [10792c 321q 0f 0s], Waze 4.6 [43065c 95q 0f 0s], OpenStreetMap 4.4 [13393c 4414q 0f 0s]

## Null pointer exception (25)

MapQuest 4.0* [13027c 313q 0f 0s], Mapbox 3.5 [2064c 6542q 0f 0s], Leaflet 3.0 [993c 0q 0f 0s], MapKit 2.9 [22c 5941q 0f 0s], Bing Maps 2.8 [2635c 2699q 0f 0s], TomTom 2.8 [4122c 101q 0f 0s], ArcGIS 2.6 [3834c 2834q 0f 0s], QGIS 2.6 [5615c 1714q 30f 0s], Citymapper 2.5 [823c 0q 0f 0s], Mapbox GL JS 2.5 [0c 2555q 0f 0s], ArcGIS Pro 2.2 [748c 0q 0f 0s], OpenLayers 2.2 [141c 5157q 3f 285s], what3words 2.2 [0c 0q 0f 0s], Moovit 2.2 [1537c 0q 0f 0s], Mapbox Studio 2.2 [0c 48q 1f 0s], Maps.me 2.1 [6758c 0q 0f 0s], Yandex Maps 2.1 [1762c 123q 0f 0s], Here WeGo 2.1 [3099c 5q 0f 0s], ArcMap 2.1 [614c 369q 0f 0s], ArcGIS Online 2.1 [0c 31q 0f 0s], Yahoo Maps 2.0 [1828c 46q 0f 0s], AllTrails 2.0 [800c 0q 0f 0s], GeoPandas 2.0 [59c 2735q 2f 0s], OsmAnd 2.0 [1242c 22q 0f 0s], umap 2.0* [0c 0q 3f 0s]

## Memory leak (58)

PostGIS 2.0 [654c 4694q 32f 0s], Azure Maps 2.0 [262c 361q 0f 0s], kepler.gl 1.9 [0c 75q 0f 0s], Google Earth Engine 1.8 [0c 815q 0f 0s], Cesium 1.6 [379c 863q 0f 0s], MapLibre GL 1.6 [0c 112q 0f 0s], geopy 1.6 [0c 521q 3f 0s], ArcGIS Server 1.6 [108c 261q 0f 0s], flutter_map 1.6 [0c 210q 0f 0s], react-map-gl 1.5 [0c 304q 0f 0s], OSRM 1.5 [343c 258q 1f 0s], geemap 1.5 [0c 44q 0f 0s], GeoDjango 1.4 [0c 1026q 0f 0s], NASA WorldWind 1.4 [1727c 144q 3f 0s], GDAL 1.4 [493c 2218q 41f 0s], MapTiler 1.4 [385c 79q 1f 0s], deck.gl 1.4 [0c 254q 0f 0s], ArcGIS Maps SDK for JavaScript 1.4 [0c 970q 0f 0s], TileMill 1.3 [0c 125q 0f 0s], GraphHopper 1.3 [182c 220q 1f 0s], OSMnx 1.3 [53c 622q 1f 0s], Turf.js 1.3 [0c 297q 1f 11s], MapInfo Pro 1.2 [288c 66q 0f 0s], SpatiaLite 1.2 [207c 238q 0f 0s], GeoServer 1.2 [242c 1615q 6f 0s], Cartopy 1.2 [0c 945q 0f 0s], Microsoft MapPoint 1.2 [337c 70q 0f 0s], Rasterio 1.2 [0c 444q 4f 0s], OpenMapTiles 1.1 [0c 112q 0f 0s], GeoTools 1.1 [59c 580q 0f 0s], Mapnik 1.1 [81c 213q 20f 0s], tmap 1.1 [0c 510q 0f 0s], MapServer 1.1 [130c 220q 20f 0s], PROJ 1.1 [160c 265q 44f 0s], gpsd 1.1 [278c 204q 31f 0s], terra 1.0* [413c 701q 0f 0s], Oracle Spatial 1.0 [0c 280q 0f 0s], GeoViews 1.0 [0c 71q 0f 0s], ENVI 0.9 [0c 39q 2f 0s], pgRouting 0.9 [0c 144q 9f 0s], CoMaps 0.8 [1900c 0q 2f 0s], tippecanoe 0.8 [0c 30q 8f 0s], NTS Net Topology Suite 0.8 [0c 148q 0f 0s], rayshader 0.8 [0c 59q 0f 0s], GEOS 0.8 [0c 239q 42f 0s], ArcObjects 0.8 [16c 195q 0f 0s], SharpMap 0.7 [0c 56q 0f 0s], GeoNetwork opensource 0.6 [55c 42q 0f 0s], PySAL 0.6 [12c 68q 1f 0s], osm2pgsql 0.6 [0c 44q 19f 0s], DotSpatial 0.6 [0c 46q 0f 0s], spatstat 0.6 [0c 455q 0f 0s], GeoMesa 0.6 [24c 159q 0f 0s], osgEarth 0.6 [0c 30q 8f 0s], GeoExt 0.6 [0c 41q 0f 0s], Boost Geometry 0.6 [0c 386q 0f 0s], Apache Sedona 0.5 [46c 30q 0f 0s], PDAL 0.3 [0c 36q 28f 0s]

## Race condition (21)

Wikimapia 1.8 [1993c 20q 0f 0s], Komoot 1.7 [1197c 0q 0f 0s], Organic Maps 1.6 [3065c 0q 6f 0s], geojson.io 1.4 [0c 23q 0f 0s], Mapshaper 1.4 [0c 17q 0f 0s], GRASS GIS 1.3 [385c 0q 21f 0s], StreetComplete 1.2 [217c 0q 0f 0s], Panoramax 1.2 [349c 0q 0f 0s], Mapzen 1.1 [83c 21q 0f 0s], Open Location Code 1.1 [2472c 5q 0f 0s], OpenSeaMap 1.1 [198c 15q 0f 0s], Marble 1.1 [232c 0q 37f 0s], openrouteservice 1.1 [0c 28q 0f 0s], Terravision 1.0 [3483c 0q 0f 0s], GPSBabel 1.0 [73c 4q 28f 559s], Navit 0.9 [125c 10q 11f 0s], Xplanet 0.7 [58c 0q 29f 0s], MapGuide Open Source 0.6 [80c 15q 0f 0s], GeoTrellis 0.6 [0c 25q 0f 0s], GeographicLib 0.5 [0c 14q 18f 0s], LibLAS 0.2 [21c 28q 16f 338s]

## Heisenbug (207)

CARTO 1.9 [328c 0q 2f 0s], Transit 1.9 [678c 0q 1f 0s], Petal Maps 1.8 [533c 0q 0f 0s], Baidu Maps 1.7 [1443c 0q 0f 0s], Google Map Maker 1.7 [583c 0q 0f 0s], leafmap 1.7 [0c 0q 0f 0s], Wikiloc 1.6 [192c 0q 0f 0s], 2GIS 1.6 [769c 0q 2f 0s], ArcView 1.6 [172c 0q 0f 0s], Folium 1.6 [0c 0q 2f 0s], ViaMichelin 1.5 [302c 0q 0f 0s], Geohash 1.5 [0c 0q 0f 0s], MapmyIndia 1.5 [820c 0q 0f 0s], Microsoft Streets & Trips 1.5 [0c 0q 0f 0s], Locus Map 1.5 [266c 0q 0f 0s], Mapillary 1.4 [1475c 0q 0f 0s], Shapely 1.4 [0c 0q 0f 0s], lonboard 1.4 [0c 0q 0f 0s], Terrafly 1.4 [47c 0q 0f 0s], Multimap 1.3 [75c 0q 0f 0s], Tencent Maps 1.3 [184c 0q 0f 0s], WorldMap 1.3 [40c 0q 0f 0s], ArcGIS Earth 1.3 [0c 0q 0f 0s], Global Mapper 1.3 [245c 0q 0f 0s], Karta GPS 1.3 [88c 0q 0f 0s], Microsoft AutoRoute 1.3 [0c 0q 0f 0s], Fiona 1.2 [0c 0q 3f 0s], Overpass Turbo 1.2 [0c 0q 0f 0s], CityEngine 1.2 [173c 0q 0f 0s], OpenRailwayMap 1.2 [456c 0q 0f 0s], Mapy.com 1.2 [944c 0q 0f 0s], GIS Cloud 1.2 [0c 0q 0f 0s], Wayfinder 1.2 [171c 0q 0f 0s], Garmin BaseCamp 1.2 [97c 0q 2f 0s], Martin 1.1 [0c 0q 3f 0s], Géoportail 1.1 [169c 0q 0f 0s], ArcInfo 1.1 [283c 0q 0f 0s], TopoZone 1.1 [0c 0q 0f 0s], Earth Point 1.1 [0c 0q 0f 0s], Ushahidi 1.1 [214c 7q 0f 0s], CycleStreets 1.1 [30c 0q 0f 0s], AutoCAD Map 3D 1.1 [0c 0q 0f 0s], S2 Geometry 1.1 [0c 0q 11f 0s], iGO 1.1 [386c 0q 0f 0s], OpenHistoricalMap 1.1 [843c 0q 0f 0s], valhalla 1.1 [0c 0q 3f 0s], Tianditu 1.1 [125c 0q 0f 0s], GEOSwift 1.0 [0c 8q 0f 0s], supercluster 1.0 [0c 6q 0f 0s], HopStop 1.0 [0c 0q 0f 0s], KartaView 1.0 [924c 0q 0f 0s], Karttapullautin 1.0 [0c 0q 0f 0s], JOSM 1.0 [158c 0q 18f 0s], Osmosis 1.0* [0c 0q 7f 0s], SPRING 1.0* [0c 0q 7f 0s], Smallworld 1.0 [226c 0q 0f 0s], SuperMap 1.0 [0c 0q 0f 0s], MapTalks.js 1.0 [0c 0q 0f 0s], Gisgraphy 1.0 [0c 0q 0f 0s], Natural Earth 1.0 [0c 0q 0f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- Komoot: Heisenbug -> Race condition — hn "komoot": 41 in the two years to 2024-12, 128 since (51 of them in the last 12 months), by 37 people before and 97 since in 43 threads; wiki Komoot: 569 readers a month in 2024-11, 1,197 now
- CoMaps: Race condition -> Memory leak — hn "comaps": 0 in the two years to 2024-12, 372 since (285 of them in the last 12 months), by 0 people before and 214 since in 77 threads; wiki CoMaps: no recorded readers in 2024-11 under this or a former title, 1,900 a month now
- Panoramax: Heisenbug -> Race condition — hn "panoramax": 15 in the two years to 2024-12, 38 since (30 of them in the last 12 months), by 4 people before and 23 since in 22 threads; wiki Panoramax: no recorded readers in 2024-11 under this or a former title, 349 a month now
- StreetComplete: Heisenbug -> Race condition — hn "streetcomplete": 110 in the two years to 2024-12, 171 since (154 of them in the last 12 months), by 84 people before and 115 since in 33 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
