# Scope: Name a computational geometry algorithm
id: computational-geometry-algorithm · by: claude (draft: the owner may veto any line)
subtitle: Named algorithms, not problems, formulas, data structures or shapes

A named method for computing with points, lines, polygons and shapes in the plane or in space: finding hulls, triangulating, intersecting, locating points, clipping, enclosing, measuring distance, simplifying. Accepts a method by the name experts use in textbooks, papers and library documentation, including the names of its authors. Covers the classic algorithms and the ones used in modern graphics, GIS, CAD, robotics and game physics. Does not accept the objects those methods produce (a hull, a Voronoi diagram) when named alone, since the question asks for a method.

## Sub-kinds
- convex hulls: Graham scan, Jarvis march (gift wrapping), Andrew's monotone chain, Quickhull, Chan's output-sensitive hull, Melkman's simple-polygon hull
- triangulation and mesh refinement: ear clipping, Hertel–Mehlhorn convex decomposition, Bowyer–Watson, Lawson flip, Ruppert's refinement, Chew's second algorithm
- Voronoi and Delaunay construction: Fortune's sweepline, Guibas–Stolfi divide and conquer, incremental Delaunay insertion
- sweep lines and intersection: Bentley–Ottmann, Shamos–Hoey, Balaban's segment intersection
- point location: Seidel's trapezoidal decomposition, Kirkpatrick's hierarchy, crossing-number and winding-number point-in-polygon tests
- clipping: Cohen–Sutherland, Liang–Barsky, Sutherland–Hodgman, Weiler–Atherton, Vatti clipping
- enclosing and extremal shapes: Welzl's smallest enclosing circle, rotating calipers (diameter and width), Seidel's linear programming
- distance and collision: GJK, EPA (expanding polytope), Lin–Canny closest features, Minkowski-sum collision tests
- simplification and curves: Douglas–Peucker (Ramer–Douglas–Peucker), Visvalingam–Whyatt, de Casteljau subdivision

## In
- Any named method that computes something from points, segments, polygons, polyhedra or shapes, whether in textbooks, a library's documentation or a paper.
- Methods named after their authors or after a shorter name (Graham scan, Bowyer–Watson, GJK).
- Sub-methods and variants with their own name (Chan's algorithm, Ruppert's refinement) count as their own entries.
- Mesh and isosurface extraction over grids and fields: marching squares, marching cubes, marching tetrahedra (owner, 2026-12-06).

## Out
- Geometric objects named without a method: convex hull, Voronoi diagram, Delaunay triangulation, alpha shape, medial axis. The method that builds them counts.
- Formulas and identities: shoelace formula, Heron's formula, Pick's theorem, the cross product.
- Data structures: kd-tree, quadtree, R-tree, BSP tree, bounding volume hierarchy. Named searches over them (kd-tree nearest-neighbour search) are the only exception, and only when the search has its own name.
- Raster and shading algorithms: Bresenham's line, scanline fill, Phong shading.
- Library and product names: CGAL, GEOS, Clipper, Qhull, Shapely. The algorithm inside them counts only under its own name.
- Plain API calls, function names and one-off instances of a method.

## Examples
- off-by-one: Graham scan, Douglas–Peucker, Cohen–Sutherland, ear clipping, Quickhull
- npe: Bowyer–Watson, Liang–Barsky, Welzl's algorithm, Sutherland–Hodgman, Jarvis march
- leak: Fortune's sweepline, Lawson flip, Visvalingam–Whyatt, rotating calipers, GJK
- race: Bentley–Ottmann, Seidel's trapezoidal decomposition, Ruppert's refinement, Weiler–Atherton, Chan's algorithm
- heisenbug: Kirkpatrick's point location, Melkman's algorithm, Vatti clipping, Chew's second algorithm, Lin–Canny

## Rulings
- 2026-12-14 · Delaunay triangulation is a problem, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- Delaunay triangulation: problem → redirect (not built yet; no guess spent)
