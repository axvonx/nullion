# Source audit: floating-point-format (Name a floating-point format)

Status draft, 59 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Reduced-precision ML formats · ~9 in bank · 5 verified missing

Missing: FP6 E3M2, FP6 E2M3, FP4 E2M1, Hybrid FP8 (HFP8), FP8 E4M3FN

- ~ github `onnx/onnx onnx`: 53 entries, 0 already in the bank, 53 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, init, deprecated, mapping, backend, bin, checker, checker, checker, common
- ✗ local `src/llvm/llvm/lib/Support/APFloat.cpp src/llvm/llvm/lib/Support/APFloat.cpp`: no such path under ~/nullion-corpora

## Decimal and scaled formats in libraries · ~0 in bank · 5 verified missing

Missing: System.Decimal (.NET), BigDecimal (Java), decimal.Decimal (Python), rust_decimal Decimal, mpdecimal

- ✗ local `src/cpython/Lib/_pydecimal.py src/cpython/Lib/_pydecimal.py`: no such path under ~/nullion-corpora
- ✗ local `src/openjdk/src/java.base/share/classes/java/math src/openjdk/src/java.base/share/classes/java/math`: no such path under ~/nullion-corpora

## Machine-specific binary formats · ~19 in bank · 4 verified missing

Missing: IBM 704 floating point, ICL 1900 floating point, Honeywell 6000 floating point, CDC Cyber 170 floating point

- ✓ url `https://en.wikipedia.org/wiki/Floating-point_arithmetic`: HTTP 200, 682109 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/llvm/llvm/lib/Support/APFloat.cpp src/llvm/llvm/lib/Support/APFloat.cpp`: no such path under ~/nullion-corpora

## Non-IEEE graphics and DSP formats · ~3 in bank · 4 verified missing

Missing: RGB9E5, LogLuv, SHARC 40-bit floating point, TMS320C4x floating point

- ✗ url `https://en.wikipedia.org/wiki/Shared_exponent`: HTTPError: HTTP Error 404: Not Found
- ~ github `KhronosGroup/OpenGL-Registry xml`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: Genglvnd, README, genglvnd, genheaders, gl, glx, glxproto.reserved, readme, readme, reg

## Extended and niche formats · ~9 in bank · 2 verified missing

Missing: triple-double, Zuse Z3 floating point

- ✗ local `src/llvm/llvm/lib/Support/APFloat.cpp src/llvm/llvm/lib/Support/APFloat.cpp`: no such path under ~/nullion-corpora
- ✓ url `https://en.wikipedia.org/wiki/Extended_precision`: HTTP 200, 285927 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## IEEE 754 binary formats · ~6 in bank · 0 verified missing

- ✓ url `https://en.wikipedia.org/wiki/IEEE_754`: HTTP 200, 505719 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/llvm/llvm/lib/Support/APFloat.cpp src/llvm/llvm/lib/Support/APFloat.cpp`: no such path under ~/nullion-corpora

## IEEE 754 decimal formats · ~4 in bank · 0 verified missing

- ✓ url `https://en.wikipedia.org/wiki/Decimal_floating_point`: HTTP 200, 153150 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Floating_point_types`: 15 entries, 12 already in the bank, 3 new. New: Extended precision, IEEE 754, Minifloat

## Posit and unum formats · ~9 in bank · 0 verified missing

- ✓ url `https://en.wikipedia.org/wiki/Unum_(number_format)`: HTTP 200, 262014 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
