# Scope: Name a color space
id: color-space · by: claude (draft: the owner may veto any line)

A named color space or encoding that defines how color values map to perceived or displayed color, as used in graphics, imaging, video, printing and color science. This covers colorimetric spaces (CIE XYZ, CIE RGB, CIE Lab, CIE LUV), device and working spaces (sRGB, Adobe RGB, Display P3, Rec. 709, Rec. 2020, ProPhoto RGB, ACEScg), perceptual and uniform spaces (CIECAM02, IPT, Oklab, HSV and HSL as named models), and transfer or encoding schemes that fix the mapping (gamma 2.2, PQ, HLG, YCbCr as a named encoding). Names are accepted at the level of the space itself, not the software that uses it.

## Sub-kinds
- colorimetric reference spaces: CIE XYZ, CIE RGB, CIE 1931 xyY, CIE Lab (L*a*b*), CIE LUV (L*u*v*)
- device and RGB working spaces: sRGB, Adobe RGB (1998), Display P3, Rec. 709, Rec. 2020, ProPhoto RGB, ACEScg, ACES2065-1
- perceptual and uniform spaces: CIECAM02, CIECAM16, IPT, Oklab, Oklch, Munsell (as a color order system)
- derived models: HSV, HSL, HSB, CMY, CMYK as named color models
- transfer and encoding schemes: PQ (SMPTE ST 2084), HLG (ARIB STD-B67), YCbCr, YUV, Y'UV, gamma 2.2 as a named encoding

## In
- Color order systems used to specify color (Munsell, Natural Color System, Pantone Matching System, RAL).
- Named spaces, models or encodings whose name is used in color management, standards, or docs.
- Historical and standardised spaces (NTSC RGB, PAL YUV, CIE 1931 RGB) when they are named as spaces.
- Abbreviations and common short forms when they name the space (sRGB, Lab, XYZ, P3).

## Out
- Color management software and engines: LittleCMS, ICC profile tools, OpenColorIO, Photoshop, ImageMagick. These apply spaces; they are not spaces.
- Individual ICC profile files and profile names (sRGB IEC61966-2.1.icc) or per-device profiles.
- File formats and codecs (PNG, JPEG, TIFF, H.264), except where the format is itself the named encoding (YCbCr).
- Single named colors (CSS "tomato") and color-matching functions as data tables.
- Rendering intents (perceptual, relative colorimetric) and gamut-mapping algorithms.
- Pixel formats and bit depths (RGBA8, 16-bit float) without a named space.

## Examples
- off-by-one: sRGB, CMYK, HSV, XYZ, Lab
- npe: Adobe RGB (1998), Display P3, Rec. 709, Rec. 2020, ProPhoto RGB
- leak: CIE RGB, CIE 1931 xyY, Oklab, Oklch, IPT
- race: CIECAM02, ACEScg, ACES2065-1, PQ (SMPTE ST 2084), HLG
- heisenbug: Munsell, NTSC RGB, PAL YUV, CIE LUV, gamma 2.2
