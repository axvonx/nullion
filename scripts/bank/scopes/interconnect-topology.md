# Scope: Name an interconnect topology
id: interconnect-topology · by: claude (draft: the owner may veto any line)

A named wiring pattern that connects processors, cores, memories, nodes or switches, counted as the pattern itself and not the link technology that carries it. Covers topologies from computer architecture, parallel and HPC systems, datacenter fabrics, on-chip networks and historical LANs, whether the name comes from a paper, a textbook or a system's docs. The answer must be a topology name, not a protocol or product.

## Sub-kinds
- shared medium: bus, token ring, the original coaxial Ethernet bus
- rings: ring, unidirectional ring, chordal ring, Intel's ring-stop interconnect
- grids and cubes: mesh, 2D torus, folded torus, hypercube, k-ary n-cube, cube-connected cycles
- multistage indirect: butterfly, Omega, banyan, Benes, Clos, de Bruijn graph
- trees and hierarchies: star, tree, fat tree, hypertree, mesh-of-trees
- fully connected: crossbar, complete graph, full mesh
- group-based high-radix: dragonfly, dragonfly+, flattened butterfly, HyperX, Slim Fly
- graph families used as networks: Kautz graph, generalized hypercube, Petersen graph

## In
- Named topologies from computer architecture textbooks, HPC and datacenter papers, and network-on-chip research.
- Named families and named variants (fat tree, dragonfly+) and historical LAN layouts (bus, star, token ring).
- Graph families that a paper names as the interconnect (de Bruijn, Kautz).

## Out
- Link protocols and technologies: PCIe, NVLink, InfiniBand, Ethernet, CXL, Infinity Fabric, UPI.
- Vendor products and machines: Slingshot, Tofu, Summit, Cray Aries.
- API and config symbols: MPI_Cart_create, hwloc object names, dimension keys in a config file.
- Routing and flow control: dimension-order routing, up*/down*, wormhole, virtual channels.
- One-off instances: a particular cluster's wiring, a single rack, one board's layout.
- Consumer Wi-Fi mesh products.
- Plain words with no named topology, such as "network" or "a tree of switches".

## Examples
- off-by-one: bus, ring, star, tree, mesh
- npe: hypercube, torus, fat tree, crossbar, butterfly
- leak: Clos, Benes, Omega network, de Bruijn graph, flattened butterfly
- race: dragonfly, HyperX, Slim Fly, Kautz graph, cube-connected cycles
- heisenbug: k-ary n-cube, mesh-of-trees, banyan network, generalized hypercube, dragonfly+
