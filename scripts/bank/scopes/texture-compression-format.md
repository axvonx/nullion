# Scope: Name a texture compression format
id: texture-compression-format · by: claude (draft: the owner may veto any line)
source kinds: papers

A named texture compression format used to store image data for GPU or graphics-pipeline sampling, in a documented standard, extension, API, or a real engine, toolchain, or paper. Covers block-compressed formats for desktop, mobile, console and web GPUs, plus formats from research or texture tools that people name as formats. Counts the format by its name, not by a variant, version or enum value.

## Sub-kinds
- Desktop block codecs: DXT1, BC1, BC3, BC4, BC5, BC6H, BC7 (Direct3D, OpenGL S3TC extensions)
- Mobile ASTC and ETC: ETC1, ETC2, EAC, ASTC (Khronos, OpenGL ES, Vulkan)
- PowerVR and Adreno/Mali legacy: PVRTC, ATITC (3DC), ATC, QTC
- Console and vendor formats: GNF, PS4 and Switch block formats, Xbox XMD-era formats
- Supercompressed and transcoding: Basis Universal (ETC1S, UASTC), Crunch, Rate-Distortion Optimized formats
- Lossless and HDR texture formats: BPTC float variants, RGBE, EXR-backed texture storage
- Research and paper formats: S3TC variants, Morton-ordered block schemes, Fixed-rate neural texture codecs named in papers
- Tiling and layout names that are formats in their own right: swizzled and tiled texture layouts only when an engine or doc names them as a format

## In
- Formats named in Khronos, Microsoft, Apple, Sony, Nintendo, AMD, ARM, Imagination or Google docs and extensions.
- Formats named by an engine, texture tool or library (Basis, Crunch, ispc texcomp, compressonator, DirectXTex).
- Common shorthand that names a single format (DXT1 for BC1, ASTC for its family).
- Formats that appear in a paper or spec with a name, even if obscure.

## Out
- Image file formats for storage or display: PNG, JPEG, WebP, KTX and DDS as containers (KTX2 and DDS name containers, not compression formats).
- Generic codecs not used for GPU textures: Zstd, LZ4, Deflate, Brotli.
- Enum values, API constants and extension strings: GL_COMPRESSED_RGBA_ASTC_4x4_KHR, DXGI_FORMAT_BC7_UNORM, VK_FORMAT_BC7_SRGB_BLOCK.
- Per-block-size variants named by size alone: ASTC 6x6, BC7 mode 3.
- Sampler, mipmap and filtering terms: anisotropic filtering, trilinear, mip chain.
- Texture file or asset pipeline tools: Photoshop, Substance, Crunch as a CLI.

## Examples
- off-by-one: DXT1, BC1, ETC1, PVRTC, ASTC
- npe: BC7, ETC2, EAC, ATC, ATITC
- leak: BC4, BC5, BC6H, QTC, UASTC
- race: Basis Universal, Crunch, GNF, RGBE, 3DC
- heisenbug: Morton-ordered block schemes, ETC1S, fixed-rate neural texture codecs, S3TC variants, rate-distortion optimized formats
