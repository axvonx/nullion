# Name a cache replacement policy
id: cache-replacement-policy · domain: os-systems · status: approved
> Any named policy that decides which cached item to evict, whether in OS page caches, hardware caches or software caches.

## Off-by-one
- LRU | Least Recently Used | lru_cache (auto)
- FIFO | First In First Out (auto)

## Works on my machine

## Null pointer exception
- MRU | Most Recently Used (auto)
- LFU | Least Frequently Used (auto)
- Random replacement | random eviction | random (auto)
- Second chance | second chance algorithm (auto)
- CLOCK | clock algorithm | clock replacement (auto)
- NRU | Not Recently Used (auto)
- LFRU | Least Frequently Recently Used (auto)

## Heisenbug
- GreedyDual (auto)
- GreedyDual-Size | GDS (auto)
- GDSF | GreedyDual-Size-Frequency (auto)
- LHD | Least Hit Density (auto)
- Hyperbolic caching (auto)
- BRRIP | Bimodal RRIP (auto)
- DRRIP | Dynamic RRIP (auto)
- FBR | Frequency-Based Replacement (auto)
- GClock (auto)
- CACHEUS (auto)
- LRB | Learning Relaxed Belady (auto)
- ACME | Adaptive Caching using Multiple Experts (auto)
- EELRU (auto)
- S3-FIFO (auto)
- BIP | Bimodal Insertion Policy (auto)
- LIP (auto)
- PDP | Protecting Distance based Policy (auto)
- SDBP | Sampling Dead Block Prediction (auto)
- SHiP | Signature-based Hit Predictor (auto)
- SHiP++ (auto)
- Hawkeye (auto)
- Mockingjay (auto)
- Glider (auto)
- MPPPB | Multiperspective Placement, Promotion, and Bypass (auto)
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
- RRIP | Re-Reference Interval Prediction (auto)
- DIP | Dynamic Insertion Policy (auto)
- SIZE (auto)
- W-TinyLFU | Window TinyLFU (auto)
- LIRS | Low Inter-reference Recency Set (auto)
- ARC | Adaptive Replacement Cache | adaptive replacement (auto)

## Bit Flip
- LeCaR

## Inbox
- LIFO (suggested: leak)
