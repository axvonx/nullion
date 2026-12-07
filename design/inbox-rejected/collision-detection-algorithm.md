# Rejected from the collision-detection-algorithm Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-05 (REVIEW-inbox.md, owner's yes)

- R-tree (suggested: race) — R-tree is a spatial index for databases; not a collision detection method per scope.

## 2026-12-07

- Axis-Aligned Bounding Box | Axis-Align Bounding Boxes (suggested: npe) — Bare bounding shape; scope excludes AABB alone as a shape, not a method.
- Möller–Trumbore intersection algorithm (suggested: leak) — Ray–triangle intersection is ray query, explicitly out of scope.
- Oriented bounding box | Oriented Bounding Boxes (suggested: npe) — Bare bounding shape, not a method; OBB tree would be the method.
- Axis-aligned bounding box (AABB) overlap test | axis-aligned bounding boxes (suggested: off-by-one) — Single AABB overlap test is explicitly out of scope.

## 2026-12-07

- Bounding volume test tree (suggested: heisenbug) — Generic description, not a named method; no source.
- Point-in-polygon (suggested: npe) — Single point test, not a shape-shape collision method.
- Rotating calipers (suggested: race) — General computational geometry technique, not a named collision detection method.

## 2026-12-07

- Sweep line algorithm (suggested: npe) — General computational geometry technique, not a collision detection method; sweep and prune is the named one.
