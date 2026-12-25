# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: GIS, map, geospatial, mapping, navigation.

## map-software

333 candidates; 208 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Shapely ⚠ counts said off-by-one | 3 | 691 | 4644 | 1.00 | race | judge (override) | race | — |
| Transit ⚠ counts said off-by-one | 10 | 296 | 2502 | 1.00 | race | judge (override) | race | — |
| Manifold System ⚠ counts said npe | 0 | 270 | 1833 | 0.79 | race | judge (override) | race | — |
| GEOS | 0 | 293 | 532 | 0.73 | npe | counts | leak | — |
| Organic Maps | 0 | 3052 | 308 | 0.71 | npe | counts | npe | — |
| sp ⚠ counts said npe | 3 | 23 | 112 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Photon ⚠ counts said npe | 0 | 167 | 220 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| stars ⚠ counts said npe | 0 | 98 | 362 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| Google Maps | 0 | 191 | 150 | 0.64 | npe | counts | off-by-one | — |
| SNAP ⚠ counts said npe | 3 | 18 | 52 | 0.62 | race | judge (override) | race | — |
| Google Earth | 0 | 232 | 70 | 0.61 | npe | counts | off-by-one | — |
| OpenStreetMap | 0 | 86 | 246 | 0.61 | npe | counts | off-by-one | — |
| Wayfinder ⚠ counts said leak | 0 | 122 | 59 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Google Earth Engine | 0 | 193 | 30 | 0.55 | leak | counts | leak | — |
| sits ⚠ counts said leak | 1 | 10 | 188 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| SPRING ⚠ counts said leak | 0 | 30 | 108 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Baidu Maps | 0 | 30 | 22 | 0.41 | leak | counts | leak | — |
| ArcGIS | 0 | 26 | 17 | 0.39 | leak | counts | npe | — |
| H3 | 1 | 2 | 32 | 0.36 | leak | counts | race | — |
| QGIS ⚠ counts said leak | 0 | 15 | 22 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| umap | 0 | 5 | 75 | 0.36 | leak | counts | race | — |
| Google Street View | 0 | 8 | 43 | 0.36 | leak | counts | npe | — |
| terra | 0 | 16 | 13 | 0.34 | leak | counts | race | — |
| Dragon ⚠ counts said leak | 0 | 10 | 17 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| GRASS GIS | 0 | 36 | 2 | 0.31 | race | counts | leak | — |
| Martin | 0 | 2 | 28 | 0.26 | race | counts | heisenbug | — |
| TomTom | 0 | 5 | 7 | 0.24 | npe | judge | npe | — |
| ENVI | 0 | 2 | 18 | 0.23 | race | counts | leak | — |
| PostGIS | 0 | 4 | 7 | 0.22 | npe | judge | npe | — |
| CoMaps | 0 | 5 | 4 | 0.21 | race | judge | race | — |
| Bing Maps | 0 | 3 | 7 | 0.21 | npe | judge | npe | — |
| FME | 1 | 1 | 2 | 0.21 | race | judge | race | — |
| AXS Map | 1 | 1 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| CARTO | 0 | 4 | 4 | 0.20 | leak | judge | leak | — |
| TorchGeo | 0 | 3 | 5 | 0.19 | heisenbug | judge | heisenbug | — |
| Waze ⚠ counts said heisenbug | 0 | 1 | 13 | 0.19 | off-by-one | judge (override) | off-by-one | — |
| Multimap | 0 | 3 | 4 | 0.18 | race | judge | race | — |
| Locus Map | 0 | 6 | 1 | 0.17 | race | judge | race | — |
| Mapillary | 0 | 0 | 23 | 0.17 | heisenbug | counts | race | — |
| Mapzen Tangram | 0 | 1 | 8 | 0.17 | heisenbug | judge | heisenbug | — |
| Leaflet | 0 | 2 | 4 | 0.16 | npe | judge | npe | — |
| Geohash | 0 | 2 | 4 | 0.16 | race | judge | race | — |
| Cesium | 0 | 2 | 4 | 0.16 | race | judge | race | — |
| VMDS | 0 | 3 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Apple Maps | 0 | 1 | 6 | 0.15 | npe | judge | npe | — |
| OSRM | 0 | 2 | 3 | 0.15 | leak | judge | leak | — |
| Marble | 0 | 0 | 15 | 0.15 | heisenbug | counts | race | — |
| Mapbox | 0 | 1 | 5 | 0.14 | leak | judge | leak | — |
| SuperMap | 0 | 2 | 2 | 0.14 | race | judge | race | — |
| GeoMedia | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| WorldMap | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| PROJ | 0 | 0 | 9 | 0.12 | leak | judge | leak | — |
| Here WeGo | 0 | 1 | 3 | 0.12 | leak | judge | leak | — |
| eCognition | 0 | 1 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| Maps.me | 0 | 2 | 1 | 0.11 | leak | judge | leak | — |
| GeoDa | 0 | 2 | 1 | 0.11 | race | judge | race | — |
| GeoServer | 0 | 2 | 1 | 0.11 | npe | judge | npe | — |
| Terrafly | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| ArcIMS | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| ArcInfo | 0 | 4 | 0 | 0.11 | race | judge | race | — |
| Whitebox Geospatial Analysis Tools | 0 | 0 | 7 | 0.11 | race | judge | race | — |
| ArcGIS Online | 0 | 1 | 2 | 0.11 | leak | judge | leak | — |
| JSTS | 0 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Overture Maps | 0 | 0 | 6 | 0.10 | race | judge | race | — |
| OSMnx | 0 | 0 | 6 | 0.10 | race | judge | race | — |
| Entwine | 0 | 0 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| MapWindow GIS | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| ArcView | 0 | 3 | 0 | 0.10 | race | judge | race | — |
| GIS Cloud | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Oracle Spatial | 0 | 3 | 0 | 0.10 | leak | judge | leak | — |
| Tencent Maps | 0 | 0 | 4 | 0.09 | race | judge | race | — |
| GeoPandas | 0 | 0 | 4 | 0.09 | race | judge | race | — |
| supercluster | 0 | 0 | 4 | 0.09 | heisenbug | judge | heisenbug | — |
| GDAL | 0 | 1 | 1 | 0.09 | npe | judge | npe | — |
| ArcGIS Pro | 0 | 1 | 1 | 0.09 | npe | judge | npe | — |
| MobilityDB | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Orfeo ToolBox | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| SpatiaLite | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| Geo Engine | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Generic Mapping Tools | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| MapServer | 0 | 2 | 0 | 0.08 | leak | judge | leak | — |
| PySAL | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Smallworld | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| leafmap | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| ArcObjects | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| iGO | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| GraphHopper | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| NASA WorldWind | 0 | 0 | 3 | 0.07 | leak | judge | leak | — |
| t-rex | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| KartaView | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| OpenLayers | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| ArcMap | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| Natural Earth | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| Apache Sedona | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| OpenAerialMap | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| S2 Geometry | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Overpass Turbo | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Kart | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Yandex Maps | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Ushahidi | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| GeoTools | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| gvSIG | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| ILWIS | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| SAGA GIS | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| uDig | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ArcGIS Server | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| CityEngine | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| MapKit | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| ERDAS | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| GeoNode | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Mapshaper | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| SFCGAL | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| geemap | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| TimeMap | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Terracotta | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Navit | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Mapnik | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Wikimapia | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| iD editor | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| OpenHistoricalMap | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| GeoNetwork opensource | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| MapGuide Open Source | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| OpenEV | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| SaTScan | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Global Mapper | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| MapInfo Pro | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Earth Point | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Folium | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| kepler.gl | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| MapLibre GL | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| deck.gl | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Potree | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| depthmapX | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| valhalla | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Panoramio | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Open Location Code | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Boost Geometry | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| osm2pgsql ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| osm2pgrouting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSMCoastline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| osmctools ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Osmium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Osmosis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Citymapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OsmAnd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AllTrails ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Komoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mapy.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moovit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neshan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wikiloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ViaMichelin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flitsmeister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karta GPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tactical NAV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TomTom AmiGO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sakay.ph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CycleStreets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GPSBabel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mapopolis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft AutoRoute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Streets & Trips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yahoo Maps ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Azure Maps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bhuvan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Géoportail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MapQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MapTiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mapbender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mapzen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenRailwayMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenSeaMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Panoramax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MapmyIndia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TopoZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xerox PARC Map Viewer | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Map24 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terravision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOSM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Potlatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StreetComplete ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIVA-GIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JUMP GIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kosmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LibLAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RustGIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TerraLib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArcEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArcExplorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArcSDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CommunityViz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maptitude ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CrimeStat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FalconView ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Garmin BaseCamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Map Overlay and Statistical System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft MapPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TNTmips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TerrSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teledyne CARIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual Nature Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xplanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LandSerf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EarthBrowser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenWebGlobe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biosphere3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpsd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TopoFusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MapDotNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2GIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apache SIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArcGIS Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ArcGIS Maps SDK for JavaScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AutoCAD Map 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baremaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cartopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deegree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DotSpatial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ferrostar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fiona ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fragstats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoDjango ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoGig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoMesa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoTrellis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoWave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoWebCache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeographicLib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoDesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H2GIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JTS Topology Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kosmtik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karttapullautin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAStools ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MapProxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MapTalks.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mapbox GL JS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mapbox Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mapchete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mergin Maps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroImages TNTgis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NextGIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTS Net Topology Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nutiteq Maps SDK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSSIM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenDroneMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenGlobus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenMapTiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenOrienteering Mapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenSphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oskari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PCI Geomatica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PDAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pg_tileserv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pg_featureserv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pgRouting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Planetiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rasdaman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rasterio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SharpMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spatial4j ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tegola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TerriaJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tile38 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TileMill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turf.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WhirlyGlobe/Maply ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ViziCities ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iTowns ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libpostal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| osgEarth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spatstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tippecanoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| titiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| what3words ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| koop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| geojson.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| geojson-vt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centamap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tianditu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wheelmap.org ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TopoQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trucker Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HopStop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petal Maps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoMod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RoboGEO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIMDIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commercial Joint Mapping Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RemoteView ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D World Atlas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mapcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Navizon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacChoro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Map Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traccar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PeakFinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D CityDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3dfier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bertin.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BruTile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMV - The Configurable Map Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EOmaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GEOSwift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoExt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoViews ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gisgraphy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LuciadRIA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LuciadLightspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LuciadFusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MovingPandas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSMExpress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TerraView ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| flutter_map ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lonboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pygeoapi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openrouteservice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DB2 Spatial Extender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magrit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cuSpatial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RoutingKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A/B Street ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CartoCSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| geopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rayshader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| react-map-gl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperMap iClient for JavaScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TauDEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RichDEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| featureserver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utilery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spl.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Waze (counts said heisenbug, now off-by-one), Wayfinder (counts said leak, now heisenbug), QGIS (counts said leak, now off-by-one), Manifold System (counts said npe, now race), SPRING (counts said leak, now heisenbug), Photon (counts said npe, now heisenbug), SNAP (counts said npe, now race), Shapely (counts said off-by-one, now race), Transit (counts said off-by-one, now race), Dragon (counts said leak, now heisenbug), sits (counts said leak, now heisenbug), sp (counts said npe, now heisenbug), stars (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## map-software
_Name a map app or GIS program_

Works on my machine:
- [ ] osm2pgsql
- [ ] Osmosis
- [ ] Osmium
- [ ] Mapnik
- [ ] GRASS GIS
- [ ] MapQuest
- [ ] OsmAnd
- [ ] uDig
- [ ] PostGIS
- [ ] OpenLayers
- [ ] MapInfo
- [ ] tippecanoe
- [ ] valhalla
- [ ] what3words
- [ ] Tippecanoe
- [ ] other: 

Bit Flip:
- [ ] osm2pgrouting
- [ ] OSMCoastline
- [ ] osmctools
- [ ] osmcoastline
- [ ] Map Overlay and Statistical System
- [ ] Flitsmeister
- [ ] Xerox PARC Map Viewer
- [ ] Mapopolis
- [ ] Karttapullautin
- [ ] MicroImages TNTgis
- [ ] Smallworld
- [ ] Tile38
- [ ] A/B Street
- [ ] t-rex
- [ ] supercluster
- [ ] uDig
- [ ] Koop
- [ ] spl.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 12 |
| aliases | done | 60 |
| recall | failed | 70 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## map-software
_Name a map app or GIS program_

Works on my machine:
- [ ] osm2pgsql
- [ ] Osmosis
- [ ] Osmium
- [ ] Mapnik
- [ ] GRASS GIS
- [ ] MapQuest
- [ ] OsmAnd
- [ ] uDig
- [ ] PostGIS
- [ ] OpenLayers
- [ ] MapInfo
- [ ] tippecanoe
- [ ] valhalla
- [ ] what3words
- [ ] Tippecanoe
- [ ] other: 

Bit Flip:
- [ ] osm2pgrouting
- [ ] OSMCoastline
- [ ] osmctools
- [ ] osmcoastline
- [ ] Map Overlay and Statistical System
- [ ] Flitsmeister
- [ ] Xerox PARC Map Viewer
- [ ] Mapopolis
- [ ] Karttapullautin
- [ ] MicroImages TNTgis
- [ ] Smallworld
- [ ] Tile38
- [ ] A/B Street
- [ ] t-rex
- [ ] supercluster
- [ ] uDig
- [ ] Koop
- [ ] spl.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 12 |
| aliases | done | 60 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 22 |
| search | failed | 0 |
| report | pending |  |

## map-software
_Name a map app or GIS program_

Works on my machine:
- [ ] osm2pgsql
- [ ] Osmosis
- [ ] Osmium
- [ ] Mapnik
- [ ] GRASS GIS
- [ ] MapQuest
- [ ] OsmAnd
- [ ] uDig
- [ ] PostGIS
- [ ] OpenLayers
- [ ] MapInfo
- [ ] tippecanoe
- [ ] valhalla
- [ ] what3words
- [ ] Tippecanoe
- [ ] other: 

Bit Flip:
- [ ] osm2pgrouting
- [ ] OSMCoastline
- [ ] osmctools
- [ ] osmcoastline
- [ ] Map Overlay and Statistical System
- [ ] Flitsmeister
- [ ] Xerox PARC Map Viewer
- [ ] Mapopolis
- [ ] Karttapullautin
- [ ] MicroImages TNTgis
- [ ] Smallworld
- [ ] Tile38
- [ ] A/B Street
- [ ] t-rex
- [ ] supercluster
- [ ] uDig
- [ ] Koop
- [ ] spl.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 12 |
| aliases | done | 60 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 22 |
| search | done | 0 |
| report | running |  |

## map-software
_Name a map app or GIS program_

Works on my machine:
- [ ] osm2pgsql
- [ ] Osmosis
- [ ] Osmium
- [ ] Mapnik
- [ ] GRASS GIS
- [ ] MapQuest
- [ ] OsmAnd
- [ ] uDig
- [ ] PostGIS
- [ ] OpenLayers
- [ ] MapInfo
- [ ] tippecanoe
- [ ] valhalla
- [ ] what3words
- [ ] Tippecanoe
- [ ] other: 

Bit Flip:
- [ ] osm2pgrouting
- [ ] OSMCoastline
- [ ] osmctools
- [ ] osmcoastline
- [ ] Map Overlay and Statistical System
- [ ] Flitsmeister
- [ ] Xerox PARC Map Viewer
- [ ] Mapopolis
- [ ] Karttapullautin
- [ ] MicroImages TNTgis
- [ ] Smallworld
- [ ] Tile38
- [ ] A/B Street
- [ ] t-rex
- [ ] supercluster
- [ ] uDig
- [ ] Koop
- [ ] spl.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 12 |
| aliases | done | 60 |
| recall | done | 61 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/map-software.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Xerox PARC Map Viewer; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 381, pass B kept 326 of 2903 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: ArcMap (its names match 2 different answers); Mapbox (its names match 2 different answers) |
| head recall | PASS | head 24/27 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 107/126 (85%); 19 Inbox-only, 0 added to the Inbox; misses: Garmin, Sygic, CoPilot, Magic Earth, SYMAP, Intergraph MGE, TileServer GL, QGIS Server, Maperitive, Tilemaker, Mapsforge, ArcGlobe ... (design/recall/map-software-probe.md) |
| link coverage | PASS | 150/317 answers have an article (0 found now) (47%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 317 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 35 | 35 |
| Race condition | 101 | 101 |
| Heisenbug | 164 | 164 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 35.

Source gaps (report only, adopting a source is the owner's call): 20 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/map-software.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Xerox PARC Map Viewer**: A real 1993 experiment and one of the first interactive web map servers, which almost nobody would think to type.
- **Works on my machine: none**: No candidate passes all three tests. The famous names (GRASS GIS, PostGIS, Mapnik, OpenLayers) are sincere answers for any GIS-literate player, and the deeper cuts (uDig, Osmosis) have no nameable in-joke reputation.

Contenders:

- Bit Flip: Karttapullautin: A real Finnish tool that generates orienteering maps from LiDAR data, and almost nobody outside that niche would think of it.
- Bit Flip: Mapopolis: A real early-2000s Palm and PocketPC map and navigation app that is now almost entirely forgotten.
- Bit Flip: Map Overlay and Statistical System: A real 1970s-80s legacy GIS (MOSS) that only GIS historians would recall.
- Works on my machine: what3words: Players type it to tease the three-word address scheme, which was widely criticized for ambiguity and proprietary lock-in, but most tech readers know it, so it may fail the sincere-answer test.
- Works on my machine: GRASS GIS: Old-school GIS people name it to show they remember the 1980s US Army CERL origins, but it is also a textbook answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## map-software
_Name a map app or GIS program_

Works on my machine:
- [ ] osm2pgsql
- [ ] Osmosis
- [ ] Osmium
- [ ] Mapnik
- [ ] GRASS GIS
- [ ] MapQuest
- [ ] OsmAnd
- [ ] uDig
- [ ] PostGIS
- [ ] OpenLayers
- [ ] MapInfo
- [ ] tippecanoe
- [ ] valhalla
- [ ] what3words
- [ ] Tippecanoe
- [ ] other: 

Bit Flip:
- [ ] osm2pgrouting
- [ ] OSMCoastline
- [ ] osmctools
- [ ] osmcoastline
- [ ] Map Overlay and Statistical System
- [ ] Flitsmeister
- [ ] Xerox PARC Map Viewer
- [ ] Mapopolis
- [ ] Karttapullautin
- [ ] MicroImages TNTgis
- [ ] Smallworld
- [ ] Tile38
- [ ] A/B Street
- [ ] t-rex
- [ ] supercluster
- [ ] uDig
- [ ] Koop
- [ ] spl.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 12 |
| aliases | done | 60 |
| recall | done | 15 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:25 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): GeoNames (A geographical database (gazetteer dataset) with web services rather than a map program; it is data, not software, so it falls outside the scope.))

- Accepted into their suggested tiers as (auto), no source names them (71): Google Street View, RoboGEO, SIMDIS, Traccar, A/B Street, sp, stars, featureserver, SYMAP, Intergraph MGE, Pelias, OpenTripPlanner, Maperitive, Tilemaker, QField, Avenza Maps, Sygic, CoPilot, Magic Earth, TileServer GL, Mapsforge, ArcGlobe, Nominatim, Gaia GPS, Survey123, ArcGIS Engine, ArcGIS Urban, AutoNavi, Baato Maps, Boeing Spatial Query Server, Cadcorp SIS, Canadian Geographic Information System, Daum Maps, DAVE-G, Digimap, Ecosystem Management Decision Support (EMDS), Eniro, FME Cloud, GeoMedia WebMap, Google Maps JavaScript API, HERE Maps JavaScript API, INSPIRE Geoportal, Kalypso, EOS Landviewer, Leica Photogrammetry Suite, Longdo Map, MapFan, Mappls, MetaCarta, Bing Geocode Dataflow API, Naver Maps, OS Maps, OneMap, Overpass API, RegioGraph, Roadtrippers, Seznam Mapy.com, Sogou Map, Stadia Maps, TerraServer-USA, The National Map, Thunderforest, US Census Geocoder, Whitebox GAT, Windows Maps, Yahoo! Japan Maps, AfriGIS Maps, Bahrain Locator, Dragon/ips, Mapcreator, NOSTRA Map.
- Folded into an existing answer as an alias (5): QGIS Server -> QGIS, Google Earth Plugin -> Google Earth, HERE -> Here WeGo, HERE Maps -> Here WeGo, gvSIG Desktop -> gvSIG.
- Rejected to design/inbox-rejected/map-software.md: 1.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Panoramio, sits, Balad, DeLorme, Geosoft, GfK GeoMarketing, Naver Map, Yandex Navigator, pycsw, search.ch/map.
- Folded into an existing answer as an alias (1): Garmin -> Garmin BaseCamp.
- Rejected to design/inbox-rejected/map-software.md: 1.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): Trucker Path, PeakFinder, ArcGIS Editor for OpenStreetMap, One Navi, The Australian National Map, Yandex Directory, AAA Map 'n' Go, ATAK, Aspen Movie Map, Canada Geographic Information System, EJScreen, FIRMS, GIS Arta, GPlates, GeoAPI, GeoTime, HKmap.live, Libre Map Project, Liveuamap, NDrive, Navigon, Nukemap, Ocean Data View, OpenCPN, PC Globe, Platial, Ramani Huria, Street Atlas USA, Streetdirectory.com, TOXMAP, Tamil Nadu Landstack, TeleNav, TerraServer.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/map-software.md: 5.
- Left for you in the Inbox: 42 (42 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:44 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 9/10; flagged (stayed in the Inbox): Spyglass (Navigation/AR app is a general tool app; evidence is only a disambiguation page, and it is not clearly a map/GIS program.))

- Accepted into their suggested tiers as (auto), no source names them (35): VMDS, Navizon, GeoBase, GeoNames, Altair Guide, SITPA-IDEAS, geo.be, Namaa, BGS Groundhog Desktop, Chandigarh Landstack, Conservation Geoportal, DeepMap, Epi Map, Etak, European Atlas of the Seas, Ferret, GenGIS, Geo-Wiki, GeoPlanet, GeoSTAC, GlobeXplorer, ICEBlock, LandView, MarineTraffic, Microsoft Research Maps, Multi-Agency Geographic Information for the Countryside, Nearmap, OneGeology, OpenCelliD, SOTA Mapping Project, Sightsmap, Street Finder, TerraGo, Territorial Environmental Information System of the Colombian Amazon, WeoGeo.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/map-software.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:00 UTC (Sonnet; its 147 unsure to Opus, which answered 144; precision check 9/10; flagged (stayed in the Inbox): ads (The CRAN Spatial view lists ads, an R package for point pattern analysis. It is a generic statistics package, and the answer is a short, ambiguous 3-letter word that matches a Wikipedia disambiguation page. Too generic for the bank.))

- Accepted into their suggested tiers as (auto), no source names them (243): Atlas GIS, Bentley Map, CalTopo, DeLorme Topo USA, DuckDB Spatial, Encarta Virtual Globe, Every Door, FATMAP, Felt, ForeFlight, HAFAS, HOT Tasking Manager, Imposm, MapRoulette, Merkaartor, NAVITIME, Navionics, Navitel, Navitia, ODYSSEY, OneBusAway, OruxMaps, Outdooractive, PAMAP, Pix4Dmapper, Protomaps, Rand McNally TripMaker, RapiD, SPANS, SYMVU, TransCAD, Vespucci, ViewRanger, Wherobots, ggmap, lwgeom, mapview, onX Hunt, rgdal, rgeos, sf, spdep, Öffi, ASComplete, AccessMap, Analytic OSM Tracker, AnyFinder, Arnis, Baato Before-After Maps, Bellingcat OpenStreetMap search, Bunting Labs OSM Extract API, CAST, Copernicus Data Space Ecosystem (CDSE), Caliper, Cartes.app, Changeset Text Search, CityStrides, Conform, Cycle.Travel, DCluster, DClusterm, Defikarte.ch, ExceedanceTools, F4map, FRK, FacilMap, FairwayMapper, Field Papers, FireYak-Hydrants, GEOmap, GNOME Maps, GWmodel, Global Forest Watch, Go Map!!, Healthsites.io, MapComplete, MapAtlas, MapLibre GL JS, MapPoster Online, Mapache, Maprizon Mobile, MyOSMatic, NLMaps, Nominatim QA, NotesReview, OSM Go!, OSM History Viewer, OSM In Realtime, OSM Inspector, OSM Landuse, OSM Monitor, OSM Statistics, OSM ↔ Wikidata, OSM2Go, OSM2World, OSMNames, OSMTracker, OSMyBiz, OnOSM, OpenBeerMap, OpenDogMap, OpenGeofiction, OpenLevelUp!, OpenStop, OpenStreetMap Tags Editor, OpenSwitchMaps, Osm Change Tiles, Osm Change Viz, OsmAPP, OsmInEdit, Osmose, PBSmapping, Pic4Review, Postpass, Potlatch 3, PraxisMapper, QuackOSM, RPyGeo, RQGIS, RSAGA, RStoolbox, raster, RgoogleMaps, Rsagacmd, SCEE, SSN2, SensorUp, Sophox, SpatialPosition, SpatialTools, StreetComplete EE, Streets GL, Tasking Manager, YoHours, achavi, BBBike, changeset-map, constrainedKriging, dggridR, dismo, DuckSpatial, elevatr, exactextractr, gdalUtilities, gdalUtils, gdalcubes, gdalraster, gdistance, gdverse, geoR, geobr, geodata, geogrid, geometa, geonapi, georob, geosapi, geosphere, geospt, geostan, geouy, ggspatial, giscoR, gstat, gwrr, hdyc, hspm, Sentinel Hub, openEO, iD, intamap, ipdw, landscapemetrics, lctools, lidR, link2GI, luna, mapSpain, mapdeck, mapedit, mapgl, mapme.biodiversity, mapmisc, mapproj, maps, mapsf, marmap, mbg, micromap, modisfast, ncf, ngspatial, node-osmium, ohsome Dashboard, openclimbing.org, opening_hours.js, openstreetmap-tag-map, osm-livechanges, osm-pbf-parser-node, osmapi, osmapiR, OSMCha, osmdata, osmextract, overpass-wrapper, overpassforge, overpy, ows4R, parzer, prettymapp, qgisprocess, r-bridge, ramps, rasterVis, recmap, rgee, rgeoda, rgrass, rgugik, rmapshaper, rnaturalearth, rpostgis, rstac, rtop, sardu, sfhotspot, sfnetworks, sgeostat, smacpod, smerc, spacetime, spaths, spconform, spind, statebins, Taginfo, terrainr, tidyterra, tigris, trip, vapour, vardiag, wk.
- Folded into an existing answer as an alias (2): node-mapnik -> Mapnik, Python-Mapnik -> Mapnik.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/map-software.md: 30.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Odyssey GIS -> ODYSSEY, OSMCha API -> OSMCha, TeachOSM Tasking Manager -> Tasking Manager.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/map-software.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
