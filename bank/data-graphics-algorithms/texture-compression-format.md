# Name a texture compression format
id: texture-compression-format · domain: data-graphics-algorithms · status: approved
> Any named block or transcodable texture compression format used by GPUs or game engines.

## Off-by-one
- DXT1 | BC1 | S3TC DXT1 | DXT (auto)
- DXT5 | DXT5nm (auto)

## Works on my machine

## Null pointer exception
- BC3 (auto)
- BC7 | BPTC (auto)
- ETC1 | Ericsson Texture Compression | ETC (auto)
- ASTC | Adaptive scalable texture compression | ASTC HDR (auto)
- S3TC | S3 Texture Compression (auto)

## Memory leak
- PVRTC | PowerVR Texture Compression (auto)

## Race condition
- Basis Universal | BasisU (auto)

## Heisenbug
- S2TC (auto)
- BasisLZ (auto)
- RGB9E5 | R9G9B9E5 (auto)
- XMD (auto)
- RGBM (auto)
- ETC1S (auto)
- Neural Texture Compression | NTC (auto)
- ETC2 (auto)
- ATC | ATITC | Adreno Texture Compression | ATI Texture Compression (auto)
- DXT3 | BC2 (auto)
- EAC | EAC RG11 (auto)
- BC4 | ATI1N | LATC1 (auto)
- BC5 | ATI2N (auto)
- BC6H | BPTC float (auto)
- QTC (auto)
- UASTC (auto)
- 3Dc | ATI2 (auto)
- RGTC (auto)
- LATC (auto)
- Crunch | CRN (auto)
- RGBE (auto)
- GNF (auto)
- DXT2 (auto)
- DXT4 (auto)
- DXN (auto)
- CMPR (auto)
- Morton-ordered block schemes (auto)

## Bit Flip
- FXT1

## Inbox
- Block linear (suggested: heisenbug)
- DXT5 YCoCg (suggested: race)
- PVRTC2 (suggested: race)
- VQ texture (suggested: race)
