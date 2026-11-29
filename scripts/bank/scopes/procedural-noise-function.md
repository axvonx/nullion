# Scope: Name a procedural noise function
id: procedural-noise-function · by: claude (draft: the owner may veto any line)

A named algorithm or family that generates coherent pseudo-random noise from a seed, lattice or hash, used for terrain, textures, shading and effects in graphics, games and simulation. Includes the named noise families and their published variants, not individual implementations, shader ports or parameter presets.

## Sub-kinds
- gradient noise: Perlin noise (1983, 2002 improved), simplex noise, OpenSimplex and OpenSimplex2
- value noise: lattice value noise with smooth interpolation, as in early Perlin-style texture code
- cellular noise: Worley noise (F1, F2, F2-F1 distances), Voronoi-based noise
- wavelet and sparse-convolution noise: Wavelet noise (Cook and DeRose 2005), Gabor noise (Lagae et al. 2009)
- fractal and sum variants: fBm, turbulence, ridged multifractal, domain-warped noise as named techniques
- hash and lattice primitives: Perlin's permutation-table hash, Jenkins hash, PCG-based hash, when used as the named noise
- gradient-based alternatives: Gradient noise (Gonzalez), curl noise, flow noise (Perlin and Neyret 2001)
- procedural texture noise in shading: Ashima and Stefan Gustavson's Simplex noise GLSL, Inigo Quilez's gradient noise
- spectral and random-field noise: Gaussian random fields, Fourier-synthesis noise, Lévy and Perlin-Worley hybrids

## In
- Named noise algorithms from papers, graphics literature, shader libraries and engine docs (Perlin, simplex, Worley, OpenSimplex2, wavelet, Gabor).
- Named fractal or domain-warp techniques that are standardly called noise functions (fBm, turbulence).
- Noise families known by their author or project name when that is how people say it (Perlin noise, Worley noise).

## Out
- Generic random number generators (rand, drand48, Mersenne Twister, xorshift) that are not a noise function.
- Per-engine or per-library function names (noise2, snoise, pnoise, SimplexNoise.cs) and shader uniforms.
- Parameters, octave counts and presets (Perlin 4 octaves, lacunarity 2.0).
- Random walks, Brownian motion as a stochastic process and Monte Carlo sampling.
- Hash functions with no noise use (MurmurHash, FNV) and cryptographic PRNGs.
- Dithering patterns (Bayer, blue noise matrices) and error-diffusion kernels (Floyd-Steinberg).
- Image filters and blur kernels (Gaussian blur, bilateral filter).

## Examples
- off-by-one: Perlin noise, Simplex noise, Worley noise, value noise, fBm
- npe: OpenSimplex2, Gabor noise, wavelet noise, curl noise, domain warping
- leak: ridged multifractal, turbulence, Gradient noise, flow noise, Gaussian random field
- race: Voronoi noise, Perlin-Worley noise, Ashima simplex noise, Lévy noise, Fourier-synthesis noise
- heisenbug: Jenkins hash noise, Perlin permutation-table noise, spectral noise synthesis, Inigo Quilez gradient noise, blue-noise-seeded value noise
