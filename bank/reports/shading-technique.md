# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## shading-technique

13 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Beam tracing ⚠ counts said npe | 0 | 32 | 6 | 0.80 | race | judge (override) | race | — |
| Global illumination | 0 | 508 | 161 | 0.80 | npe | counts | npe | — |
| Shadow volume | 0 | 46 | 4 | 0.73 | npe | counts | leak | — |
| Cone tracing ⚠ counts said npe | 0 | 16 | 6 | 0.72 | race | judge (override) | race | — |
| Metropolis light transport ⚠ counts said npe | 0 | 30 | 4 | 0.72 | race | judge (override) | race | — |
| Horizon mapping ⚠ counts said npe | 0 | 11 | 5 | 0.65 | race | judge (override) | race | — |
| Volumetric path tracing | 0 | 6 | 6 | 0.62 | race | judge | race | — |
| Phong reflection model | 0 | 4 | 5 | 0.55 | off-by-one | judge | off-by-one | — |
| Polynomial texture mapping | 0 | 10 | 2 | 0.50 | leak | counts | race | — |
| Per-pixel lighting | 0 | 1 | 4 | 0.41 | npe | judge | npe | — |
| Ray-traced ambient occlusion | 0 | 3 | 2 | 0.38 | leak | judge | leak | — |
| Distributed ray tracing | 0 | 15 | 0 | 0.32 | race | counts | race | — |
| Screen space directional occlusion | 0 | 1 | 0 | 0.08 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Horizon mapping (counts said npe, now race), Beam tracing (counts said npe, now race), Cone tracing (counts said npe, now race), Metropolis light transport (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: ambient cube, ambient occlusion, ashikhmin-shirley, banks shading, beckmann, blinn-phong, bump mapping, burley diffuse, cel shading, charlie sheen, clustered shading, cook-torrance, decoupled deferred shading, deferred lighting, deferred shading, disney brdf, displacement mapping, environment mapping, flat shading, forward shading, forward+, ggx, gooch shading, gouraud shading, half-lambert, halftone shading, hapke, hatching, he-torrance-sillion-greenberg, hemisphere lighting, image-based lighting, kajiya-kay, kulla-conty, lafortune, lambertian shading, light propagation volumes, lightmapping, linearly transformed cosines, lommel-seeliger, marschner, matcap, minnaert shading, neural shading, normal mapping, object-space shading, oren-nayar, parallax mapping, parallax occlusion mapping, path tracing, phong shading, photon mapping, physically based rendering, precomputed radiance transfer, procedural shading, radiosity, ray tracing, reflective shadow maps, relief mapping, relief shading, restir, reyes shading, rim lighting, schlick brdf, screen-space global illumination, screen-space reflections, shadow mapping, spherical gaussian lighting, spherical harmonic lighting, stipple shading, strauss shading, subsurface scattering, texture-space shading, thin-film interference, tiled deferred shading, torrance-sparrow, variable rate shading, virtual point lights, visibility buffer, voxel cone tracing, ward brdf, wrap lighting

## Re-source report

2026-11-30 16:24 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 81 -> 94 (13 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 49): 42 -> 44 playable. Still missed (no source names them; add by hand if they belong): Ward model, non-photorealistic rendering, cascaded shadow maps, variance shadow maps, percentage-closer filtering.
- Precision on added answers: 9/10 members; tier questionable: Shadow volume.
- Sources added to the plan: Category:Global illumination algorithms, Category:Shading, Category:Texture mapping; scope Main sources written: Shading, Global illumination algorithms, Texture mapping.
- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit scripts/bank/scopes/shading-technique.md if the sub-kind is wrong): stylised and physically based models, pipeline and visibility schemes for shading.
- Cost: 6 calls, 22,740 tokens in, 23,034 out; 100 s wall (scope 15s, memory 34s, pipeline 26s, names 12s, precision 12s).

### Flagged by the precision reviewer

- Global illumination (Umbrella name for a class of light-transport methods (the Wikipedia category title), not a specific technique.)

### Added, by tier

- **Off-by-one** (1): Phong reflection model
- **Null pointer exception** (3): Per-pixel lighting, Shadow volume, Global illumination
- **Memory leak** (2): Ray-traced ambient occlusion, Polynomial texture mapping
- **Race condition** (7): Horizon mapping, Screen space directional occlusion, Beam tracing, Cone tracing, Distributed ray tracing, Metropolis light transport, Volumetric path tracing
