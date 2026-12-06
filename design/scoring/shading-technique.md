# Scoring: shading-technique (Name a shading technique)

98 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 5 | 0 |
| npe | 14 (14%) | 10 | 5 |
| leak | 0 (0%) | 3 | 0 |
| race | 10 (10%) | 11 | 1 |
| heisenbug | 72 (73%) | 69 | 4 |

Same tier as today: 87/98 (89%).

## Off-by-one (2)

ray tracing 3.4 [7962c 1071q 0f 0s 0p], flat shading 3.1 [0c 0q 2f 0s 0p]

## Null pointer exception (14)

cel shading 3.0 [7513c 0q 0f 0s 0p], shadow mapping 2.7 [1243c 201q 0f 0s 18p], deferred shading 2.6 [0c 144q 0f 0s 0p], Phong shading 2.5 [2503c 102q 0f 0s 6p], ambient occlusion 2.3 [2986c 63q 0f 0s 0p], forward shading 2.3 [0c 0q 0f 0s 0p], physically based rendering 2.3 [2952c 0q 0f 0s 0p], Blinn-Phong 2.2 [2373c 0q 0f 0s 5p], Gouraud shading 2.2 [2080c 14q 0f 0s 14p], bump mapping 2.1 [1216c 62q 0f 0s 9p], lightmapping 2.1 [430c 0q 0f 0s 0p], Lambertian shading 2.0 [2982c 0q 0f 0s 2p], volumetric lighting 2.0 [740c 0q 0f 0s 0p], color bleeding 2.0* [173c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (10)

path tracing 2.0 [2797c 0q 0f 0s 0p], halftone shading 1.9 [4452c 0q 0f 0s 0p], hatching 1.8 [3535c 0q 0f 0s 0p], normal mapping 1.8 [2747c 0q 0f 0s 0p], shadow volume 1.6 [1912c 0q 0f 0s 4p], Phong reflection model 1.6 [2470c 0q 0f 0s 0p], global illumination 1.5 [1223c 0q 0f 0s 73p], stipple shading 1.4 [2579c 0q 0f 0s 0p], subsurface scattering 1.0 [1588c 0q 0f 0s 0p], thin-film interference 0.7 [3421c 0q 0f 0s 0p]

## Heisenbug (72)

procedural shading 2.0 [0c 0q 0f 0s 0p], per-pixel lighting 1.9 [123c 0q 0f 0s 3p], rim lighting 1.9 [0c 0q 0f 0s 0p], hemisphere lighting 1.9 [0c 0q 0f 0s 0p], deferred lighting 1.8 [0c 0q 0f 0s 1p], environment mapping 1.6 [356c 0q 0f 0s 8p], Half-Lambert 1.6 [0c 0q 0f 0s 0p], displacement mapping 1.5 [660c 0q 0f 0s 0p], tiled deferred shading 1.4 [0c 0q 0f 0s 0p], radiosity 1.4 [1017c 0q 0f 0s 17p], image-based lighting 1.4 [314c 0q 0f 0s 0p], relief mapping 1.3 [151c 0q 0f 0s 0p], relief shading 1.3 [0c 0q 0f 0s 4p], parallax mapping 1.3 [797c 0q 0f 0s 2p], Disney BRDF 1.3 [0c 0q 0f 0s 2p], Forward+ 1.3 [0c 0q 0f 0s 0p], ray-traced ambient occlusion 1.2 [81c 0q 0f 0s 3p], wrap lighting 1.2 [0c 0q 0f 0s 0p], screen-space reflections 1.1 [0c 0q 0f 0s 12p], spherical harmonic lighting 1.1 [178c 0q 0f 0s 0p], volumetric path tracing 1.1 [171c 0q 0f 0s 0p], visibility buffer 1.1 [0c 0q 0f 0s 0p], MatCap 1.1 [0c 0q 0f 0s 0p], distributed ray tracing 1.0 [141c 0q 0f 0s 0p], photon mapping 1.0 [593c 0q 0f 0s 3p], object-space shading 1.0 [0c 0q 0f 0s 0p], beam tracing 1.0 [157c 0q 0f 0s 0p], horizon-based ambient occlusion 1.0 [0c 0q 0f 0s 0p], Burley diffuse 0.9 [0c 0q 0f 0s 0p], Cook-Torrance 0.9 [0c 0q 0f 0s 2p], variable rate shading 0.9 [0c 0q 0f 0s 0p], screen-space global illumination 0.9 [0c 0q 0f 0s 4p], Schlick BRDF 0.9 [687c 0q 0f 0s 0p], ambient cube 0.9 [0c 0q 0f 0s 0p], GGX 0.9 [0c 0q 0f 0s 0p], Reyes shading 0.8 [215c 0q 0f 0s 0p], parallax occlusion mapping 0.8 [512c 0q 0f 0s 0p], Gooch shading 0.8 [450c 0q 0f 0s 0p], Irregular z-buffer 0.8 [38c 0q 0f 0s 0p], clustered shading 0.8 [0c 0q 0f 0s 0p], virtual point lights 0.7 [0c 0q 0f 0s 0p], decoupled deferred shading 0.7 [0c 0q 0f 0s 0p], voxel cone tracing 0.7 [0c 0q 0f 0s 2p], Ward BRDF 0.7 [0c 0q 0f 0s 0p], horizon mapping 0.7 [115c 0q 0f 0s 0p], texture-space shading 0.7 [0c 0q 0f 0s 0p], cone tracing 0.6 [256c 0q 0f 0s 0p], Beckmann 0.6 [0c 0q 0f 0s 0p], Minnaert shading 0.6 [0c 0q 0f 0s 0p], Banks shading 0.6 [0c 0q 0f 0s 0p], reflective shadow maps 0.6 [0c 0q 0f 0s 1p], Lafortune 0.6 [0c 0q 0f 0s 0p], Kulla-Conty 0.6 [0c 0q 0f 0s 0p], Charlie sheen 0.5 [0c 0q 0f 0s 0p], bidirectional path tracing 0.5 [0c 0q 0f 0s 0p], Oren-Nayar 0.5 [574c 0q 0f 0s 2p], screen space directional occlusion 0.5 [231c 0q 0f 0s 0p], ReSTIR 0.5 [1312c 0q 0f 0s 1p], Ashikhmin-Shirley 0.5 [0c 0q 0f 0s 0p], light propagation volumes 0.4 [0c 0q 0f 0s 0p] ...

## Confirmed lines the scores disagree with (never moved)

- Phong shading: off-by-one in the bank, scores say npe (Phong shading 2.5 [2503c 102q 0f 0s 6p])
- Gouraud shading: off-by-one in the bank, scores say npe (Gouraud shading 2.2 [2080c 14q 0f 0s 14p])
- cel shading: off-by-one in the bank, scores say npe (cel shading 3.0 [7513c 0q 0f 0s 0p])
- normal mapping: npe in the bank, scores say race (normal mapping 1.8 [2747c 0q 0f 0s 0p])
- deferred shading: leak in the bank, scores say npe (deferred shading 2.6 [0c 144q 0f 0s 0p])
- shadow mapping: leak in the bank, scores say npe (shadow mapping 2.7 [1243c 201q 0f 0s 18p])
- parallax mapping: leak in the bank, scores say heisenbug (parallax mapping 1.3 [797c 0q 0f 0s 2p])
- Cook-Torrance: race in the bank, scores say heisenbug (Cook-Torrance 0.9 [0c 0q 0f 0s 2p])
- Oren-Nayar: race in the bank, scores say heisenbug (Oren-Nayar 0.5 [574c 0q 0f 0s 2p])
- clustered shading: race in the bank, scores say heisenbug (clustered shading 0.8 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
