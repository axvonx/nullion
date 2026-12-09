# Scope: Name a collision detection algorithm
id: collision-detection-algorithm · by: claude (draft: the owner may veto any line)
subtitle: Overlap algorithms (e.g. SAT, GJK), not bounding shapes, single pair tests, networks or rays

A method, named in a paper, a codebase or its docs, for finding whether two shapes or objects touch, overlap or will touch, and sometimes when or where. Games, robotics, CAD, molecular simulation and graphics all use them, and most are two-phase: a cheap broad phase culls pairs, then an exact narrow phase tests the survivors. Only the method's name counts, so a player names the method or the structure that organizes it, not a single overlap test, an API call or a bounding shape on its own.

## Sub-kinds
- Broad-phase partitioning: uniform grid, spatial hash, quadtree, octree, k-d tree (games and simulation codes), bounding volume hierarchy (BVH), AABB tree (Box2D's dynamic tree).
- Sweep methods: sweep and prune (sort-and-sweep, as in I-COLLIDE and PhysX's broad phase).
- Convex narrow phase: Gilbert–Johnson–Keerthi (GJK), the expanding polytope algorithm (EPA), Minkowski portal refinement (MPR, as in libccd).
- Separating-axis tests: the separating axis theorem (SAT), oriented-bounding-box overlap tests (OBB tree).
- Feature-based tracking: Lin–Canny closest features, V-Clip (Mirtich's Voronoi-region clipping).
- Mesh and triangle tests: RAPID (OBB-tree polygon-soup collision, Gottschalk, Lin and Manocha), Möller's triangle–triangle intersection test.
- Continuous collision detection: swept AABB tests, conservative advancement, time-of-impact (TOI) solvers.
- Hierarchical polyhedral point location reused for contact tests: Dobkin–Kirkpatrick hierarchy.

## In
- Any named method or data structure whose purpose is to detect contact, overlap, or time or point of contact between geometric objects, in any field.
- Broad-phase structures that experts name as the method (sweep and prune, BVH, spatial hash), not just as a generic "acceleration structure".
- Names by author or project when that is how people say it (Lin–Canny, V-Clip, libccd's MPR, Box2D's dynamic tree).

## Out
- Single tests and bare shapes: an AABB overlap check, a sphere test, a capsule or hitbox, or "bounding box" alone. A bounding volume is a shape, not a method.
- Collision response: impulses, contact resolution, constraint solvers, restitution, friction.
- Ray queries and picking: ray casting, ray tracing, Möller–Trumbore ray–triangle intersection, mouse picking.
- Other "collision" senses: hash-table collisions (chaining, open addressing), CSMA/CD collision detection on Ethernet and Wi-Fi (a medium-access protocol, not geometry, ruled out here), and packet collisions.
- API calls and library symbols (btCollisionWorld::rayTest, b2World::Query, cudaCollide) and config names.
- Per-engine instances and class names (btDbvt as a class name, pair cache) unless the method itself is named.

## Examples
- off-by-one: quadtree, sweep and prune, GJK, separating axis theorem
- npe: BVH, uniform grid, EPA, Möller triangle–triangle test
- leak: k-d tree, MPR, AABB tree, swept AABB
- race: conservative advancement, spatial hash, octree
- heisenbug: RAPID, Lin–Canny, V-Clip
