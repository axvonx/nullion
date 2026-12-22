# Name a texture compression format
id: texture-compression-format · domain: data-graphics-algorithms · status: approved
> Any named block or transcodable texture compression format used by GPUs or game engines.

## Off-by-one
- DXT1 | BC1 | S3TC DXT1 | DXT | BC1 with no alpha | 18.1. BC1 with no alpha | BC1 with alpha | 18.2. BC1 with alpha | Block Compression (BC/S3TC) | Texture Block Compression in Direct3D 11 | VK_FORMAT_BC1_RGBA_SRGB_BLOCK | VK_FORMAT_BC1_RGBA_UNORM_BLOCK | VK_FORMAT_BC1_RGB_SRGB_BLOCK | VK_FORMAT_BC1_RGB_UNORM_BLOCK (auto)
- DXT5 | DXT5nm (auto)

## Works on my machine

## Null pointer exception
- BC3 (auto)
- BC7 | BPTC (auto)
- ETC1 | Ericsson Texture Compression | ETC | iPACKMAN (auto)
- ASTC | Adaptive scalable texture compression | ASTC HDR | ASTC 5x5 SFLOAT | VK_FORMAT_ASTC_5x5_SFLOAT_BLOCK | ASTC 5x5 SRGB | VK_FORMAT_ASTC_5x5_SRGB_BLOCK | ASTC 5x5 UNORM | VK_FORMAT_ASTC_5x5_UNORM_BLOCK | ASTC 5x5x4 SFLOAT | VK_FORMAT_ASTC_5x5x4_SFLOAT_BLOCK_EXT | ASTC 5x5x4 SRGB | VK_FORMAT_ASTC_5x5x4_SRGB_BLOCK_EXT | ASTC 5x5x4 UNORM | VK_FORMAT_ASTC_5x5x4_UNORM_BLOCK_EXT | ASTC 5x5x5 SFLOAT | VK_FORMAT_ASTC_5x5x5_SFLOAT_BLOCK_EXT | ASTC 5x5x5 SRGB | VK_FORMAT_ASTC_5x5x5_SRGB_BLOCK_EXT | ASTC 5x5x5 UNORM | VK_FORMAT_ASTC_5x5x5_UNORM_BLOCK_EXT | ASTC 6x5 SFLOAT | VK_FORMAT_ASTC_6x5_SFLOAT_BLOCK | ASTC 6x5 SRGB | VK_FORMAT_ASTC_6x5_SRGB_BLOCK | ASTC 6x5 UNORM | VK_FORMAT_ASTC_6x5_UNORM_BLOCK | ASTC 6x5x5 SFLOAT | VK_FORMAT_ASTC_6x5x5_SFLOAT_BLOCK_EXT | ASTC 6x5x5 SRGB | VK_FORMAT_ASTC_6x5x5_SRGB_BLOCK_EXT | ASTC 6x5x5 UNORM | VK_FORMAT_ASTC_6x5x5_UNORM_BLOCK_EXT | ASTC 6x6 SFLOAT | VK_FORMAT_ASTC_6x6_SFLOAT_BLOCK | ASTC 6x6 SRGB | VK_FORMAT_ASTC_6x6_SRGB_BLOCK | ASTC 6x6 UNORM | VK_FORMAT_ASTC_6x6_UNORM_BLOCK | ASTC 6x6x5 SFLOAT | VK_FORMAT_ASTC_6x6x5_SFLOAT_BLOCK_EXT | ASTC 6x6x5 SRGB | VK_FORMAT_ASTC_6x6x5_SRGB_BLOCK_EXT | ASTC 6x6x5 UNORM | VK_FORMAT_ASTC_6x6x5_UNORM_BLOCK_EXT | ASTC 6x6x6 SFLOAT | VK_FORMAT_ASTC_6x6x6_SFLOAT_BLOCK_EXT | ASTC 6x6x6 SRGB | VK_FORMAT_ASTC_6x6x6_SRGB_BLOCK_EXT | ASTC 6x6x6 UNORM | VK_FORMAT_ASTC_6x6x6_UNORM_BLOCK_EXT | ASTC 8x5 SFLOAT | VK_FORMAT_ASTC_8x5_SFLOAT_BLOCK | ASTC 4x4 | ASTC 3D | ASTC LDR | Scalable Texture Compression (auto)
- S3TC | S3 Texture Compression | DXTC | DXTn (auto)

## Memory leak
- PVRTC | PowerVR Texture Compression | PVRTC2 | PVRTC 2bpp | PVRTC 4bpp | PVRTC1 (auto)
- Arm Frame Buffer Compression (AFBC) | ARM Frame Buffer Compression | AFBC (auto)
- Dreamcast VQ (auto)

## Race condition
- Basis Universal | BasisU (auto)
- DXT5 YCoCg | YCoCg DXT5 (auto)
- Block Truncation Coding (auto)
- Color Cell Compression | CCC (auto)
- PACKMAN (auto)
- UASTC HDR (auto)
- Xbox 360 CTX1 (auto)

## Heisenbug
- S2TC | Super Simple Texture Compression (auto)
- BasisLZ (auto)
- RGB9E5 | R9G9B9E5 (auto)
- XMD (auto)
- RGBM (auto)
- ETC1S (auto)
- Neural Texture Compression | NTC (auto)
- ETC2 | RGB ETC2 | 22.1. Format RGB ETC2 | sRGB RGB ETC2 | 22.2. Format RGB ETC2 with sRGB encoding | RGBA ETC2 | 22.3. Format RGBA ETC2 | sRGB RGBA ETC2 | 22.4. Format RGBA ETC2 with sRGB encoding | RGB ETC2 with punchthrough alpha | 22.9. Format RGB ETC2 with punchthrough alpha | ETC2 RGBA8 | RGBA Compressed ETC2 | ETC2 punchthrough alpha (auto)
- ATC | ATITC | Adreno Texture Compression | ATI Texture Compression | ATC Explicit Alpha | Adreno ATC Explicit Alpha (auto)
- DXT3 | BC2 (auto)
- EAC | EAC RG11 | Unsigned R11 EAC | 22.5. Format Unsigned R11 EAC | Unsigned RG11 EAC | 22.6. Format Unsigned RG11 EAC | Signed R11 EAC | 22.7. Format Signed R11 EAC | Signed RG11 EAC | 22.8. Format Signed RG11 EAC | EAC R11 | R Compressed EAC 4 bit (auto)
- BC4 | ATI1N | LATC1 | BC4 unsigned | 19.1. BC4 unsigned | BC4 signed | 19.2. BC4 signed | RGTC1 | DXT5A (auto)
- BC5 | ATI2N | BC5 unsigned | 19.3. BC5 unsigned | BC5 signed | 19.4. BC5 signed | RGTC2 (auto)
- BC6H | BPTC float | BC6H SF16 | BC6H UF16 (auto)
- QTC (auto)
- UASTC (auto)
- 3Dc | ATI2 | Block Compression 5 (auto)
- RGTC | Red Green Texture Compression (auto)
- LATC | Luminance Alpha Texture Compression (auto)
- Crunch | CRN | Crunch (DXT1) | RGB Crunched DXT1 | Crunch (ETC1) | RGB Crunched ETC | Crunch (DXT5) | RGBA Crunched DXT5 | Crunch (ETC2A) | RGBA Crunched ETC2 (auto)
- RGBE | Radiance HDR | Radiance RGBE | Radiance RGBE image format (auto)
- GNF (auto)
- DXT2 (auto)
- DXT4 (auto)
- DXN (auto)
- CMPR | Wii CMPR (auto)
- Morton-ordered block schemes (auto)
- AFRC (auto)
- XUASTC (auto)
- Xbox 360 DXT3A (auto)

## Bit Flip
- FXT1
  note: 3dfx open-sourced FXT1 in 1999 to beat the patented S3TC; S3TC became DXT and won, and Nvidia bought 3dfx's assets the next year.

## Inbox
- VQ texture (suggested: race)
- ETC2 RGB8A1 (punch-through alpha) | RGB + 1-bit Alpha Compressed ETC2 4 bits (suggested: race)
- ETC1A4 | 3DS ETC1A4 (suggested: race)
- ASTC HDR 6x6 Intermediate (suggested: heisenbug)
- 3Dc+ (suggested: race)
- BCPack (suggested: race)
- BTC (suggested: heisenbug)
- CCS (suggested: heisenbug)
- CTX1 (suggested: heisenbug)
- DCC (suggested: leak)
- DXT3A (suggested: heisenbug)
- DXV (suggested: heisenbug)
- GST (suggested: heisenbug)
- Hap (suggested: race)
- Narrow Channel Compression (suggested: heisenbug)
- Neural Texture Block Compression (suggested: heisenbug)
- NotchLC (suggested: heisenbug)
- PVRIC (suggested: race)
- PowerVR VQ (suggested: race)
- RGBD (suggested: heisenbug)
- RXGB (suggested: heisenbug)
- TREC (suggested: heisenbug)
- Tex4x4 (suggested: heisenbug)
- Texture Set Neural Compression (suggested: heisenbug)
- UBWC (suggested: race)
- VQ (suggested: leak)
- VTC (suggested: race)
- XUASTC LDR (suggested: heisenbug)
