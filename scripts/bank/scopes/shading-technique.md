# Scope: Name a shading technique
id: shading-technique · by: claude (draft: the owner may veto any line)

Any named technique for computing how a rendered surface is shaded or lit, from per-vertex and per-pixel shading models through analytic reflectance models, shadow and surface-detail methods, and light transport to the pipeline schemes that organise shading work. Counts for real-time and offline rendering alike, and for historical methods as well as current ones.

## Sub-kinds
- per-vertex and per-pixel shading models: flat shading, Gouraud shading, Phong shading
- analytic reflectance models: Blinn-Phong, Cook-Torrance, Oren-Nayar, Minnaert shading, Lommel-Seeliger
- stylised and physically based models: cel shading, physically based rendering
- surface detail and shadowing: normal mapping, parallax mapping, shadow mapping
- light transport and environment lighting: ray tracing, ambient occlusion, subsurface scattering, spherical harmonic lighting
- pipeline and visibility schemes for shading: deferred shading, clustered shading, visibility buffer

## Main sources
- Shading: shading articles (33 names new to the bank)
- Global illumination algorithms: global illumination methods (16 names new to the bank)
- Texture mapping: surface detail methods (12 names new to the bank)

## In
- Any named shading or lighting technique in the Accepts sense, identified by its algorithm name, paper name, or common name (cel shading, Blinn-Phong).
- Techniques whose names describe the method rather than a person (normal mapping, ambient occlusion).

## Out
- Shading languages and individual shader programs: GLSL, HLSL, Slang, a named shader file.
- Graphics APIs and engines: OpenGL, Direct3D, Vulkan, Unreal Engine, Unity.
- Light types and light data: point light, spot light, directional light.
- Texture and sampling methods: mipmapping, anisotropic filtering, texture compression.
- Post-processing: tone mapping, bloom, anti-aliasing.
- Per-instance material, texture, or asset names.

## Examples
- off-by-one: flat shading, Phong shading, ray tracing
- npe: Gouraud shading, Blinn-Phong, normal mapping
- leak: ambient occlusion, shadow mapping, deferred shading
- race: clustered shading, visibility buffer, parallax mapping
- heisenbug: Minnaert shading, Lommel-Seeliger, spherical harmonic lighting
