# Scoring: collision-detection-algorithm (Name a collision detection algorithm)

95 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 10 (11%) | 11 | 0 |
| leak | 3 (3%) | 8 | 0 |
| race | 2 (2%) | 18 | 0 |
| heisenbug | 78 (82%) | 56 | 0 |

Same tier as today: 70/95 (74%).

## Off-by-one (2)

quadtree 3.1 [3881c 383q 1f 0s 45p], separating axis theorem 2.9 [0c 32q 0f 0s 0p]

## Null pointer exception (10)

swept AABB 2.7 [0c 0q 0f 0s 0p], spatial hash 2.7 [0c 0q 1f 0s 0p], uniform grid 2.6 [197c 78q 0f 0s 0p], binary space partitioning 2.5 [5209c 23q 0f 0s 0p], octree 2.5 [2230c 152q 1f 217s 40p], AABB tree 2.5 [0c 0q 0f 1182s 2p], k-d tree 2.4 [4989c 461q 0f 0s 10p], OBB tree 2.1 [0c 0q 0f 0s 0p], Box pruning 2.1 [0c 0q 0f 0s 0p], sweep and prune 2.0 [0c 1967q 0f 0s 0p]

## Memory leak (3)

interval tree 1.6 [1110c 79q 2f 0s 0p], cell list 1.6 [0c 31q 0f 0s 0p], OPCODE 0.5 [0c 485q 2f 0s 1p]

## Race condition (2)

GJK 1.8 [1506c 0q 0f 0s 0p], RECODE 0.3 [0c 0q 38f 0s 0p]

## Heisenbug (78)

BoxTree 1.9 [0c 0q 0f 0s 0p], sphere tree 1.8 [0c 0q 0f 0s 0p], loose quadtree 1.7 [0c 0q 0f 0s 0p], Verlet list 1.7 [0c 0q 0f 0s 0p], Image-space collision detection 1.6 [0c 0q 0f 0s 0p], linear BVH 1.5 [0c 0q 0f 0s 0p], loose octree 1.4 [0c 0q 0f 0s 0p], Signed distance field collision 1.4 [0c 0q 0f 0s 0p], RAPID 1.4 [0c 0q 1f 0s 0p], Multi box pruning 1.4 [0c 0q 0f 0s 0p], linear quadtree 1.2 [0c 0q 0f 0s 0p], bounding interval hierarchy 1.2 [83c 0q 0f 0s 0p], Bentley–Ottmann 1.2 [457c 0q 0f 0s 1p], openGJK 1.1 [0c 0q 0f 0s 3p], DEEP 1.1 [0c 0q 0f 0s 0p], CULLIDE 1.1 [0c 0q 0f 0s 0p], Möller triangle–triangle intersection test 1.1 [0c 0q 0f 0s 0p], linear octree 1.1 [50c 0q 0f 0s 2p], Multi-SAP 1.1 [0c 0q 0f 0s 0p], kinetic AABB tree 1.1 [0c 0q 0f 0s 0p], SWIFT 1.1 [0c 0q 0f 0s 0p], C2A 1.1 [0c 0q 0f 0s 0p], Automatic box pruning 1.1 [0c 0q 0f 0s 0p], Inner sphere tree 1.1 [0c 0q 0f 0s 0p], Lin–Canny 1.0 [0c 0q 0f 0s 0p], V-COLLIDE 1.0 [0c 0q 0f 0s 0p], k-DOP tree 1.0 [0c 0q 0f 0s 0p], Signed volumes method 1.0 [0c 0q 0f 0s 0p], V-Clip 1.0 [0c 0q 1f 0s 0p], expanding polytope algorithm 0.9 [0c 0q 0f 0s 0p], I-COLLIDE 0.9 [0c 0q 0f 0s 0p], Chipmunk BBTree 0.9 [0c 0q 0f 0s 0p], Gilbert–Johnson–Keerthi distance algorithm 0.9 [0c 0q 0f 0s 1p], conservative advancement 0.8 [0c 0q 0f 0s 0p], IMMPACT 0.8 [0c 0q 0f 0s 0p], MX-CIF quadtree 0.8 [0c 0q 0f 0s 0p], Minkowski portal refinement 0.8 [0c 0q 0f 0s 0p], Speculative contacts 0.8 [0c 0q 0f 0s 1p], Chung–Wang 0.8 [0c 0q 0f 0s 0p], H-COLLIDE 0.8 [0c 0q 0f 0s 0p], H-Walk 0.8 [0c 0q 0f 0s 0p], PQP 0.7 [0c 0q 0f 0s 0p], XenoCollide 0.7 [104c 0q 0f 0s 0p], PIVOT 0.7 [0c 0q 0f 0s 0p], Normal cone culling 0.7 [0c 0q 0f 0s 0p], Johnson's distance subalgorithm 0.7 [0c 0q 0f 0s 0p], CInDeR 0.7 [0c 0q 0f 0s 0p], DEFORMCD 0.7 [0c 0q 0f 0s 0p], Additive CCD 0.7 [0c 0q 0f 0s 0p], Shamos–Hoey 0.6 [0c 0q 0f 0s 0p], Growth distance 0.6 [0c 0q 0f 0s 0p], RSS tree 0.6 [0c 0q 0f 0s 0p], NBS contact detection 0.6 [0c 0q 0f 0s 0p], O'Rourke convex polygon intersection 0.6 [0c 0q 0f 0s 0p], Self-CCD 0.6 [0c 0q 0f 0s 0p], TightCCD 0.6 [0c 0q 0f 0s 0p], Quick-CULLIDE 0.6 [0c 0q 0f 0s 0p], BVTT front tracking 0.5 [0c 0q 0f 0s 0p], DCOL 0.5 [0c 0q 0f 0s 0p], Representative triangles 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
