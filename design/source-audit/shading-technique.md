# Source audit: shading-technique (Name a shading technique)

Status approved, 81 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Precomputed, probe and environment lighting · ~9 in bank · 7 verified missing

Missing: Horizon-based ambient occlusion, Irradiance volumes, Irradiance caching, Cube mapping, Sphere mapping, Dual paraboloid mapping, Split-sum approximation

- ✗ wiki `Category:Computer graphics lighting`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Ambient_occlusion`: HTTP 200, 111785 bytes, naming 3 of the missing (Horizon-based ambient occlusion, Cube mapping, Sphere mapping): needs fetching (fetch-references.py) and an extract

## Specular, microfacet and BRDF models · ~20 in bank · 6 verified missing

Missing: Trowbridge-Reitz distribution, Kelemen-Szirmay-Kalos BRDF, Hanrahan-Krueger BRDF, Heidrich-Seidel anisotropic model, Poulin-Fournier anisotropic model, Chiang hair BSDF

- ✓ url `https://en.wikipedia.org/wiki/Bidirectional_reflectance_distribution_function`: HTTP 200, 219360 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `mrdoob/three.js src/renderers/shaders/ShaderChunk`: 109 entries, 0 already in the bank, 109 new (shares almost nothing with the bank: probably not a list of this category). New: alphahash fragment.glsl, alphahash pars fragment.glsl, alphamap fragment.glsl, alphamap pars fragment.glsl, alphatest fragment.glsl, alphatest pars fragment.glsl, aomap fragment.glsl, aomap pars fragment.glsl, batching pars vertex.glsl, batching vertex.glsl

## Shadows, subsurface and physical-optics effects · ~4 in bank · 5 verified missing

Missing: Percentage-closer filtering, Variance shadow mapping, Cascaded shadow maps, Shadow volumes, Percentage-closer soft shadows

- ✓ url `https://en.wikipedia.org/wiki/Shadow_mapping`: HTTP 200, 163222 bytes, naming 3 of the missing (Percentage-closer filtering, Cascaded shadow maps, Shadow volumes): needs fetching (fetch-references.py) and an extract
- ✗ wiki `Category:Computer graphics lighting`: no such category in the local index

## Offline global illumination and light transport · ~4 in bank · 4 verified missing

Missing: Bidirectional path tracing, Metropolis light transport, Vertex connection and merging, Progressive photon mapping

- ✓ wiki `Category:Computer graphics algorithms`: 391 entries, 9 already in the bank, 382 new; lists 1 of the missing (Metropolis light transport). New: 3D reconstruction from multiple images, 3D selfie, Abel transform, ActionShot, Acutance, Adaptive histogram equalization, Akima spline, Albert Bijaoui, Alpha compositing, Alpha to coverage
- ✓ url `https://en.wikipedia.org/wiki/Global_illumination`: HTTP 200, 264098 bytes, naming 2 of the missing (Metropolis light transport, Progressive photon mapping): needs fetching (fetch-references.py) and an extract

## Real-time approximate global illumination · ~5 in bank · 3 verified missing

Missing: Dynamic diffuse global illumination, Radiance cascades, Sparse voxel octree global illumination

- ✗ wiki `Category:Computer graphics lighting`: no such category in the local index

## Surface detail and normal perturbation · ~7 in bank · 3 verified missing

Missing: Horizon mapping, Toksvig mapping, Vector displacement mapping

- ✓ url `https://en.wikipedia.org/wiki/Bump_mapping`: HTTP 200, 106860 bytes, naming 1 of the missing (Horizon mapping): needs fetching (fetch-references.py) and an extract
- ~ github `mrdoob/three.js src/renderers/shaders/ShaderChunk`: 109 entries, 0 already in the bank, 109 new (shares almost nothing with the bank: probably not a list of this category). New: alphahash fragment.glsl, alphahash pars fragment.glsl, alphamap fragment.glsl, alphamap pars fragment.glsl, alphatest fragment.glsl, alphatest pars fragment.glsl, aomap fragment.glsl, aomap pars fragment.glsl, batching pars vertex.glsl, batching vertex.glsl

## Shading pipelines and execution strategies · ~15 in bank · 3 verified missing

Missing: Light pre-pass rendering, Multi-rate shading, Deferred texturing

- ✓ url `https://en.wikipedia.org/wiki/Deferred_shading`: HTTP 200, 279382 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Computer graphics algorithms`: 391 entries, 9 already in the bank, 382 new. New: 3D reconstruction from multiple images, 3D selfie, Abel transform, ActionShot, Acutance, Adaptive histogram equalization, Akima spline, Albert Bijaoui, Alpha compositing, Alpha to coverage

## Non-photorealistic and stylized shading · ~5 in bank · 1 verified missing

Missing: Pen-and-ink rendering

- ✗ wiki `Category:Non-photorealistic rendering`: no such category in the local index

## Diffuse and classic rasterizer shading · ~12 in bank · 0 verified missing

- ✗ wiki `Category:Computer graphics lighting`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Shading`: HTTP 200, 210223 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
