# Scoring: shading-technique (Name a shading technique)

98 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 5 | 0 |
| npe | 14 (14%) | 10 | 5 |
| leak | 0 (0%) | 3 | 0 |
| race | 9 (9%) | 11 | 1 |
| heisenbug | 73 (74%) | 69 | 4 |

Same tier as today: 88/98 (90%).

## Off-by-one (2)

ray tracing 3.4 [7962c 1071q 0f 0s], flat shading 3.1 [0c 0q 2f 0s]

## Null pointer exception (14)

cel shading 3.0 [7513c 0q 0f 0s], shadow mapping 2.7 [1243c 201q 0f 0s], deferred shading 2.6 [0c 144q 0f 0s], Phong shading 2.5 [2503c 102q 0f 0s], ambient occlusion 2.3 [2986c 63q 0f 0s], forward shading 2.3 [0c 0q 0f 0s], physically based rendering 2.3 [2952c 0q 0f 0s], Blinn-Phong 2.2 [2373c 0q 0f 0s], Gouraud shading 2.2 [2080c 14q 0f 0s], bump mapping 2.1 [1216c 62q 0f 0s], lightmapping 2.1 [430c 0q 0f 0s], Lambertian shading 2.0 [2982c 0q 0f 0s], volumetric lighting 2.0 [740c 0q 0f 0s], color bleeding 2.0* [173c 0q 0f 0s]

## Memory leak (0)



## Race condition (9)

path tracing 2.0 [2797c 0q 0f 0s], halftone shading 1.9 [4452c 0q 0f 0s], hatching 1.8 [3535c 0q 0f 0s], normal mapping 1.8 [2747c 0q 0f 0s], shadow volume 1.6 [1912c 0q 0f 0s], Phong reflection model 1.6 [2470c 0q 0f 0s], stipple shading 1.4 [2579c 0q 0f 0s], subsurface scattering 1.0 [1588c 0q 0f 0s], thin-film interference 0.7 [3421c 0q 0f 0s]

## Heisenbug (73)

procedural shading 2.0 [0c 0q 0f 0s], per-pixel lighting 1.9 [123c 0q 0f 0s], rim lighting 1.9 [0c 0q 0f 0s], hemisphere lighting 1.9 [0c 0q 0f 0s], deferred lighting 1.8 [0c 0q 0f 0s], environment mapping 1.6 [356c 0q 0f 0s], Half-Lambert 1.6 [0c 0q 0f 0s], displacement mapping 1.5 [660c 0q 0f 0s], global illumination 1.5 [1223c 0q 0f 0s], tiled deferred shading 1.4 [0c 0q 0f 0s], radiosity 1.4 [1017c 0q 0f 0s], image-based lighting 1.4 [314c 0q 0f 0s], relief mapping 1.3 [151c 0q 0f 0s], relief shading 1.3 [0c 0q 0f 0s], parallax mapping 1.3 [797c 0q 0f 0s], Disney BRDF 1.3 [0c 0q 0f 0s], Forward+ 1.3 [0c 0q 0f 0s], ray-traced ambient occlusion 1.2 [81c 0q 0f 0s], wrap lighting 1.2 [0c 0q 0f 0s], screen-space reflections 1.1 [0c 0q 0f 0s], spherical harmonic lighting 1.1 [178c 0q 0f 0s], volumetric path tracing 1.1 [171c 0q 0f 0s], visibility buffer 1.1 [0c 0q 0f 0s], MatCap 1.1 [0c 0q 0f 0s], distributed ray tracing 1.0 [141c 0q 0f 0s], photon mapping 1.0 [593c 0q 0f 0s], object-space shading 1.0 [0c 0q 0f 0s], beam tracing 1.0 [157c 0q 0f 0s], horizon-based ambient occlusion 1.0 [0c 0q 0f 0s], Burley diffuse 0.9 [0c 0q 0f 0s], Cook-Torrance 0.9 [0c 0q 0f 0s], variable rate shading 0.9 [0c 0q 0f 0s], screen-space global illumination 0.9 [0c 0q 0f 0s], Schlick BRDF 0.9 [687c 0q 0f 0s], ambient cube 0.9 [0c 0q 0f 0s], GGX 0.9 [0c 0q 0f 0s], Reyes shading 0.8 [215c 0q 0f 0s], parallax occlusion mapping 0.8 [512c 0q 0f 0s], Gooch shading 0.8 [450c 0q 0f 0s], Irregular z-buffer 0.8 [38c 0q 0f 0s], clustered shading 0.8 [0c 0q 0f 0s], virtual point lights 0.7 [0c 0q 0f 0s], decoupled deferred shading 0.7 [0c 0q 0f 0s], voxel cone tracing 0.7 [0c 0q 0f 0s], Ward BRDF 0.7 [0c 0q 0f 0s], horizon mapping 0.7 [115c 0q 0f 0s], texture-space shading 0.7 [0c 0q 0f 0s], cone tracing 0.6 [256c 0q 0f 0s], Beckmann 0.6 [0c 0q 0f 0s], Minnaert shading 0.6 [0c 0q 0f 0s], Banks shading 0.6 [0c 0q 0f 0s], reflective shadow maps 0.6 [0c 0q 0f 0s], Lafortune 0.6 [0c 0q 0f 0s], Kulla-Conty 0.6 [0c 0q 0f 0s], Charlie sheen 0.5 [0c 0q 0f 0s], bidirectional path tracing 0.5 [0c 0q 0f 0s], Oren-Nayar 0.5 [574c 0q 0f 0s], screen space directional occlusion 0.5 [231c 0q 0f 0s], ReSTIR 0.5 [1312c 0q 0f 0s], Ashikhmin-Shirley 0.5 [0c 0q 0f 0s] ...

## Confirmed lines the scores disagree with (never moved)

- Phong shading: off-by-one in the bank, scores say npe (Phong shading 2.5 [2503c 102q 0f 0s])
- Gouraud shading: off-by-one in the bank, scores say npe (Gouraud shading 2.2 [2080c 14q 0f 0s])
- cel shading: off-by-one in the bank, scores say npe (cel shading 3.0 [7513c 0q 0f 0s])
- normal mapping: npe in the bank, scores say race (normal mapping 1.8 [2747c 0q 0f 0s])
- deferred shading: leak in the bank, scores say npe (deferred shading 2.6 [0c 144q 0f 0s])
- shadow mapping: leak in the bank, scores say npe (shadow mapping 2.7 [1243c 201q 0f 0s])
- parallax mapping: leak in the bank, scores say heisenbug (parallax mapping 1.3 [797c 0q 0f 0s])
- Cook-Torrance: race in the bank, scores say heisenbug (Cook-Torrance 0.9 [0c 0q 0f 0s])
- Oren-Nayar: race in the bank, scores say heisenbug (Oren-Nayar 0.5 [574c 0q 0f 0s])
- clustered shading: race in the bank, scores say heisenbug (clustered shading 0.8 [0c 0q 0f 0s])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
