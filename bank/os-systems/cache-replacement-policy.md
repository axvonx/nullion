# Name a cache replacement policy
id: cache-replacement-policy · domain: os-systems · status: draft
> Any named policy that decides which cached item to evict, whether in OS page caches, hardware caches or software caches.

## Off-by-one
- LRU | Least Recently Used | lru_cache (auto)
- FIFO | First In First Out (auto)

## Works on my machine
- ARC | Adaptive Replacement Cache | adaptive replacement
- W-TinyLFU | Window TinyLFU
- LIRS | Low Inter-reference Recency Set

## Null pointer exception
- MRU | Most Recently Used (auto)
- LFU | Least Frequently Used (auto)
- Random replacement | random eviction | random (auto)
- Second chance | second chance algorithm (auto)
- CLOCK | clock algorithm | clock replacement (auto)
- NRU | Not Recently Used (auto)
- LFRU (auto)

## Heisenbug
- GreedyDual (auto)
- GreedyDual-Size (auto)
- GDSF (auto)
- LHD | Least Hit Density (auto)
- Hyperbolic caching (auto)
- BRRIP | Bimodal RRIP (auto)
- DRRIP | Dynamic RRIP (auto)
- FBR (auto)
- GClock (auto)
- CACHEUS (auto)
- LRB (auto)
- ACME (auto)
- EELRU (auto)
- S3-FIFO (auto)
- BIP (auto)
- LIP (auto)
- PDP (auto)
- SDBP (auto)
- SHiP (auto)
- SHiP++ (auto)
- Hawkeye (auto)
- Mockingjay (auto)
- Glider (auto)
- MPPPB (auto)
- Pseudo-LIFO (auto)
- GD-Wheel (auto)
- GD* (auto)
- LRU-MIN (auto)
- AdaptSize (auto)
- 2Q | Two-Queue | 2-queue (auto)
- SLRU | Segmented LRU | segmented least recently used (auto)
- Tree-PLRU | Tree pseudo-LRU | pseudo-LRU (auto)
- LRU-K (auto)
- CLOCK-Pro (auto)
- TinyLFU (auto)
- SRRIP | Static RRIP (auto)
- SIEVE (auto)
- CAR | Clock with Adaptive Replacement (auto)
- LRFU (auto)
- MQ | Multi-Queue (auto)
- MGLRU | Multi-Gen LRU (auto)
- Bit-PLRU (auto)
- LFU-DA (auto)
- Segmented FIFO (auto)
- RRIP (auto)
- DIP (auto)
- SIZE (auto)

## Bit Flip
- LeCaR
