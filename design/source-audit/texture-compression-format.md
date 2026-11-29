# Source audit: texture-compression-format (Name a texture compression format)

Status draft, 37 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Mobile ASTC and ETC · ~4 in bank · 4 verified missing

Missing: ETC2_RGB8, ETC2_RGBA8, ETC2_RGB8A1, EAC_R11

- ✓ url `https://registry.khronos.org/OpenGL/extensions/OES/OES_compressed_ETC1_RGB8_texture.txt`: HTTP 200, 17696 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://registry.khronos.org/OpenGL/extensions/KHR/KHR_texture_compression_astc_hdr.txt`: HTTP 200, 92599 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression

## Desktop block codecs · ~16 in bank · 3 verified missing

Missing: ATI1, ATI2, 3Dc+

- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression
- ✓ url `https://learn.microsoft.com/en-us/windows/win32/direct3d10/d3d10-graphics-programming-guide-resources-block-compression`: HTTP 200, 75672 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/linux/drivers/gpu/drm`: no such path under ~/nullion-corpora

## Console and vendor formats · ~4 in bank · 3 verified missing

Missing: GXT, GTF, TPL

- ✓ local `refs/wikipedia-lists/List_of_file_formats.json`: a file (166040 bytes) naming 2 of the missing (GTF, TPL): needs an extract regex to harvest
- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression

## Supercompressed and transcoding · ~5 in bank · 3 verified missing

Missing: CRN, Oodle Texture, UASTC HDR

- ~ github `BinomialLLC/basis_universal transcoder`: 26 entries, 1 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: astc cfgs, astc hdr core, astc helpers, containers, containers impl, dds transcoder, etc1 mods, file headers, idct, transcoder
- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression

## Tiling and layout names that are formats in their own right · ~1 in bank · 3 verified missing

Missing: Z-order curve, Hilbert curve, Twiddled

- ~ wiki `Category:Texture mapping`: 18 entries, 0 already in the bank, 18 new (shares almost nothing with the bank: probably not a list of this category). New: Alpha mapping, Bump mapping, Clipmap, Cube mapping, Displacement mapping, Horizon mapping, Mode 7, Normal mapping, Parallax mapping, Parallax occlusion mapping
- ✗ local `src/linux/include/uapi/drm/drm_fourcc.h`: no such path under ~/nullion-corpora

## Lossless and HDR texture formats · ~4 in bank · 2 verified missing

Missing: LogLuv, R11G11B10F

- ✓ url `https://registry.khronos.org/OpenGL/extensions/KHR/KHR_texture_compression_astc_hdr.txt`: HTTP 200, 92599 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression

## Research and paper formats · ~2 in bank · 2 verified missing

Missing: BTC, Vector quantization

- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 2 of the missing (BTC, Vector quantization): needs an extract regex to harvest

## PowerVR and Adreno/Mali legacy · ~3 in bank · 1 verified missing

Missing: PVRTC1

- ✓ url `https://www.khronos.org/registry/OpenGL/extensions/IMG/IMG_texture_compression_pvrtc.txt`: HTTP 200, 8624 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://registry.khronos.org/OpenGL/extensions/AMD/AMD_compressed_ATC_texture.txt`: HTTP 200, 4856 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Texture compression`: 8 entries, 7 already in the bank, 1 new. New: Texture compression
