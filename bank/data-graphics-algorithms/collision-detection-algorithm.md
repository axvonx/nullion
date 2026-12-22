# Name a collision detection algorithm
id: collision-detection-algorithm · domain: data-graphics-algorithms · status: approved
> Any named algorithm for testing or computing intersection or distance between two convex or polygonal shapes or meshes.

## Off-by-one
- separating axis theorem | SAT | separating axis test | Gottschalk OBB overlap test (auto)
- quadtree | Quaternary tree | Quadtree decomposition (auto)

## Works on my machine

## Null pointer exception
- AABB tree | dynamic AABB tree | BB tree | bounding volume hierarchy | BVH | bounding box tree | bvh tree | bounding volume tree | DBVT (auto)
- binary space partitioning | BSP | BSP tree | Binary Space Partition | Binary space partition tree (auto)
- spatial hash | spatial hashing | spatial hash grid | hash grid | Optimized spatial hashing (auto)
- sweep and prune | sort and sweep | SaP (auto)
- k-d tree | k-dimensional tree (auto)
- uniform grid | spatial grid | grid broad phase | uniform spatial grid (auto)
- swept AABB | swept AABB test (auto)
- OBB tree | oriented bounding box tree | oriented bounding box hierarchy (auto)
- octree | oct tree | octree collision | Octal tree (auto)
- Box pruning (auto)

## Memory leak
- cell list | linked cell method (auto)
- interval tree (auto)
- Gilbert–Johnson–Keerthi distance algorithm (auto)
- Multi-SAP (auto)
- Speculative contacts (auto)

## Race condition
- GJK | Gilbert-Johnson-Keerthi | Cameron's enhanced GJK (auto)
- Bridson continuous collision detection | Bridson continuous collision (auto)
- Devillers–Guigue triangle test (auto)
- Muller–Preparata algorithm (auto)

## Heisenbug
- Lin–Canny | Lin-Canny closest features | Lin-Canny | Lin-Canny Closest Features Algorithm (auto)
- V-Clip (auto)
- RAPID | Robust and Accurate Polygon Interference Detection (auto)
- loose octree (auto)
- I-COLLIDE | Interactive and Exact Collision Detection (auto)
- linear quadtree (auto)
- Johnson's distance subalgorithm | Johnson's distance algorithm (auto)
- Guigue–Devillers triangle test (auto)
- Chung–Wang (auto)
- kinetic AABB tree (auto)
- XenoCollide (auto)
- SWIFT | Speedy Walking via Improved Feature Testing (auto)
- CULLIDE (auto)
- V-COLLIDE (auto)
- DEEP (auto)
- linear octree (auto)
- MX-CIF quadtree | MX-CIF (auto)
- Chipmunk BBTree (auto)
- Chazelle–Dobkin (auto)
- expanding polytope algorithm | EPA (auto)
- Möller triangle–triangle intersection test | Moller triangle-triangle test | Möller triangle-triangle intersection test (auto)
- conservative advancement | Time of impact | TOI (auto)
- Minkowski portal refinement | MPR (auto)
- sphere tree (auto)
- bounding interval hierarchy | BIH (auto)
- k-DOP tree | DOP tree (auto)
- Shamos–Hoey (auto)
- linear BVH | LBVH (auto)
- Bentley–Ottmann (auto)
- loose quadtree (auto)
- Verlet list | Verlet neighbor list (auto)
- Dobkin–Kirkpatrick hierarchy | Dobkin-Kirkpatrick hierarchy (auto)
- PQP | Proximity Query Package (auto)
- Dynamic Plane Shifting BSP Traversal (auto)
- Voxmap-PointShell (auto)

## Bit Flip
- Tight-Inclusion CCD
  note: Its 2021 ACM TOG paper (Wang, Ferguson, Schneider, Jiang, Attene, Panozzo) built a large continuous-collision benchmark and showed that established CCD methods could miss real collisions; Tight-Inclusion was designed to guarantee no false negatives.

## Inbox
- Nesterov-accelerated GJK (suggested: race)
- O'Rourke convex polygon intersection (suggested: race)
