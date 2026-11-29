# Scope: Name a routing protocol
id: routing-protocol · by: claude (draft: the owner may veto any line)

A protocol by which routers or other network nodes exchange reachability or path information so they can choose where to forward traffic, on any network: the Internet, enterprise and campus networks, data-centre fabrics, wireless mesh and ad hoc networks, sensor networks, and historical vendor stacks. It covers interior and exterior gateway protocols, multicast routing, and the protocols built for mobile or low-power networks. The named protocol counts whether it is standardised, vendor-specific or historical. The spec does not count the algorithm behind a protocol, a router product, or the commands used to configure one.

## Sub-kinds
- Interior gateway protocols: RIP, RIPv2, OSPF, IS-IS, EIGRP, Cisco's IGRP, Babel
- Exterior gateway protocols: BGP, BGP-4, the historical EGP, IDRP (ISO's inter-domain protocol)
- Multicast routing: PIM-SM, PIM-DM, DVMRP, MOSPF, MSDP, BGMP
- Ad hoc and mesh (MANET): AODV, DSR, OLSR, DSDV, ZRP, B.A.T.M.A.N., HSLS (Hazy Sighted Link State)
- Sensor and low-power networks: RPL, LEACH, Directed Diffusion
- Legacy and vendor stacks: IPX RIP, AppleTalk's RTMP, DECnet Phase IV routing, Novell's NLSP, XNS RIP
- Segment routing architectures, when named as routing: SR-MPLS and SRv6, as named routing approaches (not the label or header formats)

## In
- Standardised, proprietary, historical and vendor-era protocols alike, if experts name them as routing protocols in a real codebase, RFC, vendor document or paper.
- Protocols known by an acronym or by their full name, such as Open Shortest Path First or Routing Information Protocol.
- Named variants that are protocols in their own right (RIPng, OSPFv3, MP-BGP, PIM-SM).

## Out
- Algorithms and families, not protocols: Dijkstra, Bellman-Ford, Floyd-Warshall, link-state, distance-vector, path-vector.
- Routing software and projects: Quagga, FRR, BIRD, GateD, XORP, Zebra.
- Layer-2 loop prevention and bridging: spanning tree, STP, RSTP, TRILL.
- First-hop redundancy, which is not routing: VRRP, HSRP, GLBP, CARP.
- Label distribution and signalling, which carry labels but are not routing: LDP, RSVP-TE.
- Overlay lookup schemes from distributed hash tables: Chord, Kademlia, Pastry.
- Tunnelling and forwarding mechanisms: GRE, IPsec, MPLS as a forwarding plane.
- Configuration statements, CLI keywords and message types: `router ospf`, `route-map`, BGP UPDATE, OSPF LSA, KEEPALIVE.
- Per-deployment instances: a company's AS number, a particular peering session, a named route-reflector.

## Examples
- off-by-one: RIP, OSPF, BGP, IS-IS, EIGRP
- npe: OLSR, AODV, PIM-SM, Babel, IGRP
- leak: DSDV, DSR, RPL, DVMRP, MOSPF
- race: NLSP, LEACH, RTMP, IDRP, ZRP
- heisenbug: HSLS, Directed Diffusion, BGMP, DECnet Phase IV routing, IPX RIP
