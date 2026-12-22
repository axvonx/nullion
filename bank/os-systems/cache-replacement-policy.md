# Name a cache replacement policy
id: cache-replacement-policy · domain: os-systems · status: approved
> Any named policy that decides which cached item to evict, whether in OS page caches, hardware caches or software caches.

## Off-by-one
- LRU | Least Recently Used | lru_cache (auto)
- FIFO | First In First Out | FIFO queuing | FCFS (auto)

## Works on my machine

## Null pointer exception
- MRU | Most Recently Used | MRU eviction (auto)
- LFU | Least Frequently Used (auto)
- random replacement | random eviction | random (auto)
- second chance | second chance algorithm (auto)
- CLOCK | clock algorithm | clock replacement (auto)
- NRU | Not Recently Used (auto)
- LFRU | Least Frequently Recently Used (auto)
- Belady's MIN | Belady's | Bélády's algorithm (auto)
- LIFO | Last In First Out (auto)
- Round-robin (auto)

## Memory leak
- Working Set (auto)

## Race condition
- LFU with dynamic aging (auto)
- WSClock (auto)

## Heisenbug
- GreedyDual (auto)
- GreedyDual-Size | GDS (auto)
- GDSF | GreedyDual-Size-Frequency (auto)
- LHD | Least Hit Density (auto)
- Hyperbolic caching | Hyperbolic | Hyperbolic hyperbolic (auto)
- BRRIP | Bimodal RRIP (auto)
- DRRIP | Dynamic RRIP (auto)
- FBR | Frequency-Based Replacement (auto)
- GClock | Generalized CLOCK (auto)
- CACHEUS (auto)
- LRB | Learning Relaxed Belady (auto)
- ACME | Adaptive Caching using Multiple Experts (auto)
- EELRU | Early Eviction LRU (auto)
- S3-FIFO (auto)
- BIP | Bimodal Insertion Policy (auto)
- LIP | LRU Insertion Policy (auto)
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
- GD* | GreedyDual-Star (auto)
- LRU-MIN (auto)
- AdaptSize (auto)
- SLRU | Segmented LRU | segmented least recently used (auto)
- tree-PLRU | Tree pseudo-LRU | pseudo-LRU (auto)
- LRU-K (auto)
- CLOCK-Pro (auto)
- TinyLFU (auto)
- SRRIP | Static RRIP (auto)
- SIEVE (auto)
- CAR | Clock with Adaptive Replacement (auto)
- LRFU (auto)
- MQ | Multi-Queue (auto)
- MGLRU | Multi-Gen LRU (auto)
- bit-PLRU (auto)
- LFU-DA (auto)
- segmented FIFO (auto)
- RRIP | Re-Reference Interval Prediction (auto)
- DIP | Dynamic Insertion Policy (auto)
- SIZE (auto)
- W-TinyLFU | Window TinyLFU (auto)
- LIRS | Low Inter-reference Recency Set (auto)
- ARC | Adaptive Replacement Cache | adaptive replacement (auto)
- LeCaR | Learning Cache Replacement (auto)
- Clock2Q+ (auto)
- FIFO-Merge (auto)
- GLCache (auto)
- QD-LP (auto)
- S4-FIFO (auto)
- 3LCache | 3LCache 3lcache (auto)
- EVA (auto)
- LNC-R-W3 (auto)
- Leeway (auto)

## Bit Flip
- 2Q | Two-Queue | 2-queue
  note: PostgreSQL 8.0.2 replaced its ARC buffer replacement with 2Q because IBM held a patent on ARC, and 8.1 then moved to clock sweep.

## Inbox
- Aging (suggested: leak)
- NFU (suggested: leak)
