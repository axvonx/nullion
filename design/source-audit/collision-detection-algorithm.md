# Source audit: collision-detection-algorithm (Name a collision detection algorithm)

Status draft, 46 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Broad-phase partitioning · ~21 in bank · 3 verified missing

Missing: R-tree, R*-tree, Hierarchical grid

- ✗ wiki `Category:Collision detection`: no such category in the local index
- ~ github `bulletphysics/bullet3 src/BulletCollision/BroadphaseCollision`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: btAxisSweep3, btAxisSweep3, btAxisSweep3Internal, btBroadphaseInterface, btBroadphaseProxy, btBroadphaseProxy, btCollisionAlgorithm, btCollisionAlgorithm, btDbvt, btDbvt
- ✓ github `flexible-collision-library/fcl include/fcl/broadphase`: 20 entries, 4 already in the bank, 16 new. New: SSaP inl, SSaP, SaP inl, bruteforce inl, bruteforce, collision manager inl, collision manager, continuous collision manager inl, continuous collision manager, dynamic AABB tree inl

## Mesh and triangle tests · ~6 in bank · 3 verified missing

Missing: Möller–Trumbore ray–triangle intersection, Akenine-Möller triangle–AABB overlap test, Segment–triangle intersection test

- ~ github `flexible-collision-library/fcl include/fcl/narrowphase`: 30 entries, 0 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: collision inl, collision, collision object inl, collision object, collision request inl, collision request, collision result inl, collision result, contact inl, contact
- ~ github `bulletphysics/bullet3 src/BulletCollision/CollisionShapes`: 80 entries, 0 already in the bank, 80 new (shares almost nothing with the bank: probably not a list of this category). New: btBox2dShape, btBox2dShape, btBoxShape, btBoxShape, btBvhTriangleMeshShape, btBvhTriangleMeshShape, btCapsuleShape, btCapsuleShape, btCollisionMargin, btCollisionShape

## Sweep methods · ~4 in bank · 2 verified missing

Missing: Plane sweep, Rotating calipers

- ✓ wiki `Category:Computational geometry`: 201 entries, 6 already in the bank, 195 new; lists 1 of the missing (Rotating calipers). New: 3SUM, Adaptive k d tree, Algorithmic Geometry, Alpha shape, Arrangement, Art Gallery Theorems and Algorithms, Art gallery problem, Badouel intersection algorithm, Barrier resilience, Bentley–Ottmann algorithm
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 1 of the missing (Rotating calipers): needs an extract regex to harvest

## Convex narrow phase · ~9 in bank · 2 verified missing

Missing: Gilbert–Johnson–Keerthi distance algorithm, Voronoi-clip

- ~ github `danfis/libccd src`: 17 entries, 1 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, CMakeLists, Makefile, Makefile.include, alloc, ccd, ccd, dbg, list, polytope
- ~ github `bulletphysics/bullet3 src/BulletCollision/NarrowPhaseCollision`: 33 entries, 0 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: btComputeGjkEpaPenetration, btContinuousConvexCollision, btContinuousConvexCollision, btConvexCast, btConvexCast, btConvexPenetrationDepthSolver, btDiscreteCollisionDetectorInterface, btGjkCollisionDescription, btGjkConvexCast, btGjkConvexCast
- ~ github `jrouwe/JoltPhysics Jolt/Geometry`: 27 entries, 0 already in the bank, 27 new (shares almost nothing with the bank: probably not a list of this category). New: AABox, AABox4, ClipPoly, ClosestPoint, ConvexHullBuilder, ConvexHullBuilder, ConvexHullBuilder2D, ConvexHullBuilder2D, ConvexSupport, EPAConvexHullBuilder

## Separating-axis tests · ~1 in bank · 2 verified missing

Missing: Separating hyperplane theorem, OBBTree overlap test

- ~ github `bulletphysics/bullet3 src/BulletCollision/NarrowPhaseCollision`: 33 entries, 0 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: btComputeGjkEpaPenetration, btContinuousConvexCollision, btContinuousConvexCollision, btConvexCast, btConvexCast, btConvexPenetrationDepthSolver, btDiscreteCollisionDetectorInterface, btGjkCollisionDescription, btGjkConvexCast, btGjkConvexCast
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## Continuous collision detection · ~3 in bank · 2 verified missing

Missing: Speculative contacts, Swept sphere test

- ~ github `jrouwe/JoltPhysics Jolt/Physics/Collision`: 56 entries, 0 already in the bank, 56 new (shares almost nothing with the bank: probably not a list of this category). New: AABoxCast, ActiveEdgeMode, ActiveEdges, BackFaceMode, BroadPhase, CastConvexVsTriangles, CastConvexVsTriangles, CastResult, CastSphereVsTriangles, CastSphereVsTriangles
- ✗ wiki `Category:Collision detection`: no such category in the local index

## Feature-based tracking · ~3 in bank · 1 verified missing

Missing: Voronoi-clip

- ~ github `danfis/libccd src`: 17 entries, 1 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, CMakeLists, Makefile, Makefile.include, alloc, ccd, ccd, dbg, list, polytope
- ✗ wiki `Category:Collision detection`: no such category in the local index

## Hierarchical polyhedral point location reused for contact tests · ~1 in bank · 1 verified missing

Missing: Kirkpatrick point location

- ✓ wiki `Category:Computational geometry`: 201 entries, 6 already in the bank, 195 new. New: 3SUM, Adaptive k d tree, Algorithmic Geometry, Alpha shape, Arrangement, Art Gallery Theorems and Algorithms, Art gallery problem, Badouel intersection algorithm, Barrier resilience, Bentley–Ottmann algorithm
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 0 of the missing: needs an extract regex to harvest
