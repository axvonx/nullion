# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## shading-technique

3 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Volumetric lighting | 0 | 12 | 9 | 0.40 | leak | counts | leak | — |
| Color bleeding | 0 | 13 | 26 | 0.40 | leak | counts | race | — |
| Irregular z-buffer | 0 | 5 | 0 | 0.40 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: ambient cube, ambient occlusion, ashikhmin-shirley, banks shading, beam tracing, beckmann, blinn-phong, bump mapping, burley diffuse, cel shading, charlie sheen, clustered shading, cone tracing, cook-torrance, decoupled deferred shading, deferred lighting, deferred shading, disney brdf, displacement mapping, distributed ray tracing, environment mapping, flat shading, forward shading, forward+, ggx, global illumination, gooch shading, gouraud shading, half-lambert, halftone shading, hapke, hatching, he-torrance-sillion-greenberg, hemisphere lighting, horizon mapping, image-based lighting, kajiya-kay, kulla-conty, lafortune, lambertian shading, light propagation volumes, lightmapping, linearly transformed cosines, lommel-seeliger, marschner, matcap, metropolis light transport, minnaert shading, neural shading, normal mapping, object-space shading, oren-nayar, parallax mapping, parallax occlusion mapping, path tracing, per-pixel lighting, phong reflection model, phong shading, photon mapping, physically based rendering, polynomial texture mapping, precomputed radiance transfer, procedural shading, radiosity, ray tracing, ray-traced ambient occlusion, reflective shadow maps, relief mapping, relief shading, restir, reyes shading, rim lighting, schlick brdf, screen space directional occlusion, screen-space global illumination, screen-space reflections, shadow mapping, shadow volume, spherical gaussian lighting, spherical harmonic lighting, stipple shading, strauss shading, subsurface scattering, texture-space shading, thin-film interference, tiled deferred shading, torrance-sparrow, variable rate shading, virtual point lights, visibility buffer, volumetric path tracing, voxel cone tracing, ward brdf, wrap lighting

## Re-source report

2026-11-30 18:28 UTC, scripts/bank/resource.py (pipeline v1, 10859a3+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 94 -> 97 (3 added). Scope: existing.
- Head recall (probe of 60): 51 -> 51 playable. Still missed (no source names them; add by hand if they belong): Cascaded shadow maps, Variance shadow maps, Exponential shadow maps, Percentage-closer soft shadows, Light tracing, Monte Carlo ray tracing, Horizon-based ambient occlusion, Bidirectional path tracing, Irradiance caching.
- Precision on added answers: 3/3 members.
- Sources added to the plan: Category:3D rendering. Note: hand-added plan sources not harvested before: Category:3D rendering.
- Cost: 7 calls, 27,261 tokens in, 24,675 out; 98 s wall (memory 55s, pipeline 26s, names 10s, precision 6s).

### Added, by tier

- **Memory leak** (2): Volumetric lighting, Color bleeding
- **Heisenbug** (1): Irregular z-buffer

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:15 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Bidirectional path tracing, Horizon-based ambient occlusion.
- Folded into an existing answer as an alias (1): Smooth shading -> Gouraud shading.
- Rejected to design/inbox-rejected/shading-technique.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Hanrahan–Krueger model, Ward anisotropic model.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/shading-technique.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Hanrahan–Krueger, Microfacet model.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/shading-technique.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Cube mapping, Schlick's approximation, Shader lamps, Spectral rendering, Sphere mapping.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/shading-technique.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:34 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Bidirectional texture function.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/shading-technique.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:54 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Cascaded shadow maps, Inferred lighting, Irradiance caching, Percentage-closer filtering, Variance shadow maps, Percentage-closer soft shadows, Ray marching.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (2): Fast Phong shading -> Phong shading, Per-vertex lighting -> Gouraud shading.
- Rejected to design/inbox-rejected/shading-technique.md: 0.
- Left for you in the Inbox: 2 (0 unsure, 2 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
