# Scoring: map-software (Name a map app or GIS program)

316 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (2%) | 5 | 0 |
| npe | 27 (9%) | 25 | 0 |
| leak | 60 (19%) | 58 | 0 |
| race | 22 (7%) | 21 | 0 |
| heisenbug | 202 (64%) | 207 | 0 |

Same tier as today: 306/316 (97%).

## Off-by-one (5)

Google Maps 6.3 [166082c 66141q 1f 0s 2948p], Google Earth 5.0 [66878c 1039q 6f 0s 302p], Apple Maps 4.7 [10792c 321q 0f 0s 646p], Waze 4.6 [43065c 95q 0f 0s 261p], OpenStreetMap 4.4 [13393c 4414q 0f 0s 604p]

## Null pointer exception (27)

MapQuest 4.0* [13027c 313q 0f 0s 123p], Mapbox 3.5 [2064c 6542q 0f 0s 176p], Leaflet 3.0 [993c 0q 0f 0s 18p], MapKit 2.9 [22c 5941q 0f 0s 22p], Bing Maps 2.8 [2635c 2699q 0f 0s 37p], TomTom 2.8 [4122c 101q 0f 0s 90p], ArcGIS 2.6 [3834c 2834q 0f 0s 185p], QGIS 2.6 [5615c 1714q 30f 0s 197p], Citymapper 2.5 [823c 0q 0f 0s 36p], Mapbox GL JS 2.5 [0c 2555q 0f 0s 12p], ArcGIS Pro 2.2 [748c 0q 0f 0s 10p], OpenLayers 2.2 [141c 5157q 3f 285s 8p], what3words 2.2 [0c 0q 0f 0s 33p], Moovit 2.2 [1537c 0q 0f 0s 3p], Mapbox Studio 2.2 [0c 48q 1f 0s 1p], Maps.me 2.1 [6758c 0q 0f 0s 58p], Yandex Maps 2.1 [1762c 123q 0f 0s 9p], Here WeGo 2.1 [3099c 5q 0f 0s 8p], ArcMap 2.1 [614c 369q 0f 0s 7p], ArcGIS Online 2.1 [0c 31q 0f 0s 8p], Yahoo Maps 2.0 [1828c 46q 0f 0s 5p], AllTrails 2.0 [800c 0q 0f 0s 46p], GeoPandas 2.0 [59c 2735q 2f 0s 39p], OsmAnd 2.0 [1242c 22q 0f 0s 250p], umap 2.0* [0c 0q 3f 0s 0p], StreetComplete 1.2 [217c 0q 0f 0s 116p], CoMaps 0.8 [1900c 0q 2f 0s 214p]

## Memory leak (60)

PostGIS 2.0 [654c 4694q 32f 0s 219p], Azure Maps 2.0 [262c 361q 0f 0s 1p], kepler.gl 1.9 [0c 75q 0f 0s 11p], Google Earth Engine 1.8 [0c 815q 0f 0s 9p], Komoot 1.7 [1197c 0q 0f 0s 98p], Organic Maps 1.6 [3065c 0q 6f 0s 253p], Cesium 1.6 [379c 863q 0f 0s 9p], MapLibre GL 1.6 [0c 112q 0f 0s 34p], geopy 1.6 [0c 521q 3f 0s 4p], ArcGIS Server 1.6 [108c 261q 0f 0s 1p], flutter_map 1.6 [0c 210q 0f 0s 0p], react-map-gl 1.5 [0c 304q 0f 0s 2p], OSRM 1.5 [343c 258q 1f 0s 30p], geemap 1.5 [0c 44q 0f 0s 0p], GeoDjango 1.4 [0c 1026q 0f 0s 3p], NASA WorldWind 1.4 [1727c 144q 3f 0s 1p], GDAL 1.4 [493c 2218q 41f 0s 77p], MapTiler 1.4 [385c 79q 1f 0s 26p], deck.gl 1.4 [0c 254q 0f 0s 27p], ArcGIS Maps SDK for JavaScript 1.4 [0c 970q 0f 0s 1p], TileMill 1.3 [0c 125q 0f 0s 0p], GraphHopper 1.3 [182c 220q 1f 0s 15p], OSMnx 1.3 [53c 622q 1f 0s 0p], Turf.js 1.3 [0c 297q 1f 11s 3p], MapInfo Pro 1.2 [288c 66q 0f 0s 0p], SpatiaLite 1.2 [207c 238q 0f 0s 10p], GeoServer 1.2 [242c 1615q 6f 0s 13p], Cartopy 1.2 [0c 945q 0f 0s 4p], Microsoft MapPoint 1.2 [337c 70q 0f 0s 1p], Rasterio 1.2 [0c 444q 4f 0s 10p], Panoramax 1.2 [349c 0q 0f 0s 22p], OpenMapTiles 1.1 [0c 112q 0f 0s 8p], GeoTools 1.1 [59c 580q 0f 0s 2p], Mapnik 1.1 [81c 213q 20f 0s 1p], tmap 1.1 [0c 510q 0f 0s 0p], MapServer 1.1 [130c 220q 20f 0s 6p], PROJ 1.1 [160c 265q 44f 0s 10p], gpsd 1.1 [278c 204q 31f 0s 6p], terra 1.0* [413c 701q 0f 0s 0p], Oracle Spatial 1.0 [0c 280q 0f 0s 0p], GeoViews 1.0 [0c 71q 0f 0s 0p], ENVI 0.9 [0c 39q 2f 0s 0p], pgRouting 0.9 [0c 144q 9f 0s 15p], tippecanoe 0.8 [0c 30q 8f 0s 11p], NTS Net Topology Suite 0.8 [0c 148q 0f 0s 1p], rayshader 0.8 [0c 59q 0f 0s 1p], GEOS 0.8 [0c 239q 42f 0s 0p], ArcObjects 0.8 [16c 195q 0f 0s 0p], SharpMap 0.7 [0c 56q 0f 0s 0p], GeoNetwork opensource 0.6 [55c 42q 0f 0s 1p], PySAL 0.6 [12c 68q 1f 0s 0p], osm2pgsql 0.6 [0c 44q 19f 0s 0p], DotSpatial 0.6 [0c 46q 0f 0s 0p], spatstat 0.6 [0c 455q 0f 0s 0p], GeoMesa 0.6 [24c 159q 0f 0s 0p], osgEarth 0.6 [0c 30q 8f 0s 0p], GeoExt 0.6 [0c 41q 0f 0s 0p], Boost Geometry 0.6 [0c 386q 0f 0s 0p], Apache Sedona 0.5 [46c 30q 0f 0s 9p], PDAL 0.3 [0c 36q 28f 0s 0p]

## Race condition (22)

Wikimapia 1.8 [1993c 20q 0f 0s 2p], Geohash 1.5 [0c 0q 0f 0s 18p], Mapillary 1.4 [1475c 0q 0f 0s 31p], geojson.io 1.4 [0c 23q 0f 0s 5p], Mapshaper 1.4 [0c 17q 0f 0s 4p], GRASS GIS 1.3 [385c 0q 21f 0s 2p], OpenRailwayMap 1.2 [456c 0q 0f 0s 19p], Mapy.com 1.2 [944c 0q 0f 0s 28p], Mapzen 1.1 [83c 21q 0f 0s 4p], Open Location Code 1.1 [2472c 5q 0f 0s 15p], OpenSeaMap 1.1 [198c 15q 0f 0s 2p], Marble 1.1 [232c 0q 37f 0s 0p], openrouteservice 1.1 [0c 28q 0f 0s 4p], Terravision 1.0 [3483c 0q 0f 0s 0p], JOSM 1.0 [158c 0q 18f 0s 38p], GPSBabel 1.0 [73c 4q 28f 559s 0p], Navit 0.9 [125c 10q 11f 0s 0p], Xplanet 0.7 [58c 0q 29f 0s 2p], MapGuide Open Source 0.6 [80c 15q 0f 0s 0p], GeoTrellis 0.6 [0c 25q 0f 0s 1p], GeographicLib 0.5 [0c 14q 18f 0s 3p], LibLAS 0.2 [21c 28q 16f 338s 0p]

## Heisenbug (202)

CARTO 1.9 [328c 0q 2f 0s 5p], Transit 1.9 [678c 0q 1f 0s 0p], Petal Maps 1.8 [533c 0q 0f 0s 0p], Baidu Maps 1.7 [1443c 0q 0f 0s 2p], Google Map Maker 1.7 [583c 0q 0f 0s 0p], leafmap 1.7 [0c 0q 0f 0s 0p], Wikiloc 1.6 [192c 0q 0f 0s 4p], 2GIS 1.6 [769c 0q 2f 0s 1p], ArcView 1.6 [172c 0q 0f 0s 1p], Folium 1.6 [0c 0q 2f 0s 0p], ViaMichelin 1.5 [302c 0q 0f 0s 0p], MapmyIndia 1.5 [820c 0q 0f 0s 1p], Microsoft Streets & Trips 1.5 [0c 0q 0f 0s 1p], Locus Map 1.5 [266c 0q 0f 0s 0p], Shapely 1.4 [0c 0q 0f 0s 0p], lonboard 1.4 [0c 0q 0f 0s 1p], Terrafly 1.4 [47c 0q 0f 0s 0p], Multimap 1.3 [75c 0q 0f 0s 12p], Tencent Maps 1.3 [184c 0q 0f 0s 0p], WorldMap 1.3 [40c 0q 0f 0s 0p], ArcGIS Earth 1.3 [0c 0q 0f 0s 0p], Global Mapper 1.3 [245c 0q 0f 0s 0p], Karta GPS 1.3 [88c 0q 0f 0s 1p], Microsoft AutoRoute 1.3 [0c 0q 0f 0s 0p], Fiona 1.2 [0c 0q 3f 0s 0p], Overpass Turbo 1.2 [0c 0q 0f 0s 0p], CityEngine 1.2 [173c 0q 0f 0s 1p], GIS Cloud 1.2 [0c 0q 0f 0s 0p], Wayfinder 1.2 [171c 0q 0f 0s 0p], Garmin BaseCamp 1.2 [97c 0q 2f 0s 0p], Martin 1.1 [0c 0q 3f 0s 0p], Géoportail 1.1 [169c 0q 0f 0s 0p], ArcInfo 1.1 [283c 0q 0f 0s 1p], TopoZone 1.1 [0c 0q 0f 0s 0p], Earth Point 1.1 [0c 0q 0f 0s 0p], Ushahidi 1.1 [214c 7q 0f 0s 0p], CycleStreets 1.1 [30c 0q 0f 0s 0p], AutoCAD Map 3D 1.1 [0c 0q 0f 0s 0p], S2 Geometry 1.1 [0c 0q 11f 0s 11p], iGO 1.1 [386c 0q 0f 0s 0p], OpenHistoricalMap 1.1 [843c 0q 0f 0s 8p], valhalla 1.1 [0c 0q 3f 0s 0p], Tianditu 1.1 [125c 0q 0f 0s 0p], GEOSwift 1.0 [0c 8q 0f 0s 0p], supercluster 1.0 [0c 6q 0f 0s 0p], HopStop 1.0 [0c 0q 0f 0s 0p], KartaView 1.0 [924c 0q 0f 0s 2p], Karttapullautin 1.0 [0c 0q 0f 0s 0p], SPRING 1.0* [0c 0q 7f 0s 0p], Osmosis 1.0* [0c 0q 7f 0s 0p], Smallworld 1.0 [226c 0q 0f 0s 0p], MapTalks.js 1.0 [0c 0q 0f 0s 0p], Gisgraphy 1.0 [0c 0q 0f 0s 0p], SuperMap 1.0 [0c 0q 0f 0s 1p], Natural Earth 1.0 [0c 0q 0f 0s 2p], ERDAS 1.0 [0c 0q 0f 0s 1p], GeoNode 1.0 [0c 0q 0f 0s 2p], 3D World Atlas 1.0 [32c 0q 0f 0s 2p], OpenGlobus 1.0 [0c 1q 0f 0s 0p], koop 1.0 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- CoMaps: Memory leak -> Null pointer exception — hn "comaps": 0 in the two years to 2024-12, 372 since (285 of them in the last 12 months), by 0 people before and 214 since in 78 threads; wiki CoMaps: no recorded readers in 2024-11 under this or a former title, 1,900 a month now
- Panoramax: Race condition -> Memory leak — hn "panoramax": 15 in the two years to 2024-12, 37 since (30 of them in the last 12 months), by 4 people before and 22 since in 22 threads; wiki Panoramax: no recorded readers in 2024-11 under this or a former title, 349 a month now
- StreetComplete: Memory leak -> Null pointer exception — hn "streetcomplete": 111 in the two years to 2024-12, 172 since (155 of them in the last 12 months), by 85 people before and 116 since in 33 threads
- Komoot: Race condition -> Memory leak — hn "komoot": 45 in the two years to 2024-12, 129 since (51 of them in the last 12 months), by 38 people before and 98 since in 44 threads; wiki Komoot: 569 readers a month in 2024-11, 1,197 now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
