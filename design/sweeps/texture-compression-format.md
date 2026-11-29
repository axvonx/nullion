# Precision sweep: texture-compression-format

36 unconfirmed answers judged; 3 moved to the Inbox. Put one back by moving its line to its tier and dropping `(suggested: ...)` (or run promote-inbox.py --any-source).

## Moved to the Inbox

- PVRTC2 (Race condition): A version of PVRTC. The spec says to count formats by name, not by version, so it is out of scope as a separate entry.
- ASTC HDR (Race condition): A profile/mode of the ASTC family rather than a separate named format; the scope says to count the format by name, not by variant.
- VQ texture (Race condition): A generic description (vector quantization) rather than a format name.

## Kept

- ASTC
- DXT1
- ETC2 (tier doubted: Khronos/OpenGL ES format and a Wikipedia article on the ETC family exists. The spec places ETC2 at npe, not off-by-one.)
- ATC
- DXT3
- DXT5
- BC3
- BC7
- EAC
- BC4
- BC5
- BC6H
- QTC
- UASTC
- 3Dc
- Basis Universal
- RGTC
- LATC
- Crunch
- RGBE
- GNF
- DXT2
- DXT4
- DXN
- CMPR
- S2TC
- BasisLZ
- RGB9E5 (tier doubted: A named shared-exponent HDR texture format (also R9G9B9E5 in D3D); the scope covers HDR formats. Working graphics programmers know it, so race fits better than heisenbug.)
- XMD
- RGBM (tier doubted: A named HDR encoding used in game engines to store HDR in 8-bit textures. Rendering specialists know it, so race fits better than heisenbug.)
- ETC1S
- Neural Texture Compression
- Morton-ordered block schemes
