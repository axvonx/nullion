# Scope: Name an image file format
id: image-file-format · by: claude (draft: the owner may veto any line)

A named file format that stores a single raster or vector picture, on any system, current or historical. The answer is the format itself, by its name or its common abbreviation, and not a program, library, codec or compression method that reads or writes it.

## Sub-kinds
- raster bitmap formats: pixel-grid files such as PNG, JPEG, GIF, BMP, TIFF, WebP, QOI, TGA, PCX and ILBM (IFF)
- vector formats: files that store shapes and paths, such as SVG, EPS, CGM, WMF and EMF
- pixel-map and interchange families: simple or exchange-oriented formats such as PBM, PGM, PPM, PAM, XBM, XPM and GEM IMG

## In
- Any raster or vector image format, current or historical, from any platform or vendor.
- The format's name or its standard abbreviation, such as JPEG, PPM or EMF.
- Formats defined by a standard, a vendor or a single influential program, if people name them as image formats.

## Out
- Video and animation containers (MP4, MKV, AVI) and generic archives (ZIP, tar).
- Page description and document formats (PDF, PostScript as a language), even when they embed images.
- Compression algorithms and codecs on their own (DEFLATE, LZW, Huffman, RLE).
- Colour profiles and spaces (ICC, sRGB, CMYK).
- Image libraries and programs that read or write formats (libpng, ImageMagick, GIMP).
- 3D model, font and CAD exchange formats (OBJ, glTF, TTF, DXF).
- Per-file names and extensions that point at one particular image.

## Examples
- off-by-one: PNG, JPEG, GIF, BMP, SVG
- npe: TIFF, WebP, EPS, PPM, XPM
- leak: TGA, PCX, ILBM, WMF, CGM
- race: QOI, JPEG XL, EMF, PGM, XBM
- heisenbug: GEM IMG, PICT, SGI RGB, Utah RLE, Sun Rasterfile
