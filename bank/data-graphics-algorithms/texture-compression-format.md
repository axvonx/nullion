# Name a texture compression format
id: texture-compression-format · domain: data-graphics-algorithms · status: draft
> Any named block or transcodable texture compression format used by GPUs or game engines.

## Off-by-one
- ASTC | Adaptive scalable texture compression (auto)
- DXT1 | BC1 | S3TC DXT1 | DXT (auto)
- ETC2 (auto)

## Works on my machine
- ETC1 | Ericsson Texture Compression | ETC
- PVRTC | PowerVR Texture Compression
- S3TC | S3 Texture Compression

## Null pointer exception
- ATC | ATITC | Adreno Texture Compression | ATI Texture Compression (auto)
- DXT3 (auto)
- DXT5 (auto)
- BC3 (auto)
- BC7 (auto)
- EAC (auto)

## Memory leak
- BC4 (auto)
- BC5 (auto)
- BC6H (auto)
- QTC (auto)
- UASTC (auto)

## Race condition
- 3Dc (auto)
- Basis Universal (auto)
- RGTC (auto)
- LATC (auto)
- PVRTC2 (auto)
- Crunch (auto)
- RGBE (auto)
- GNF (auto)
- DXT2 (auto)
- DXT4 (auto)
- DXN (auto)
- ASTC HDR (auto)
- VQ texture (auto)
- CMPR (auto)

## Heisenbug
- S2TC (auto)
- BasisLZ (auto)
- RGB9E5 (auto)
- XMD (auto)
- RGBM (auto)
- ETC1S (auto)
- Neural Texture Compression (auto)
- Morton-ordered block schemes (auto)

## Bit Flip
- FXT1

## Inbox
- DXT5nm (suggested: race)
- Block linear (suggested: heisenbug)
- RDO formats (suggested: heisenbug)
- Swizzled texture layout (suggested: heisenbug)
- EAC RG11 (suggested: race)
- DXT5 YCoCg (suggested: race)
