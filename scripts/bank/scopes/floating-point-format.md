# Scope: Name a floating-point format
id: floating-point-format · by: claude (draft: the owner may veto any line)

A named binary or decimal floating-point representation (a published bit layout, rounding and special-value rules) as defined by a standard, vendor, hardware design, or paper, including historical and current formats used in hardware, software, and numerical libraries. Counts the format's own name or its common nickname, not a data type, API call, or one-off instance of a value.

## Sub-kinds
- IEEE 754 binary formats: binary16 (half), binary32 (single), binary64 (double), binary128 (quad), binary80 (x87 extended)
- IEEE 754 decimal formats: decimal32, decimal64, decimal128 (BID and DPD encodings)
- Machine-specific binary formats: VAX F_floating and G_floating, IBM hexadecimal floating point (HFP, System/360), Cray floating point, Burroughs B5000 format
- Reduced-precision ML formats: bfloat16, TensorFloat-32 (TF32), FP8 E4M3 and E5M2, MX formats (MXFP4, MXFP6)
- Posit and unum formats: posit, Type III unum, Gustafson's posit32 and posit16
- Extended and niche formats: double-double, quad-double, Microsoft Binary Format (MBF), Zilog Z80 BCD-float, Intel 8087 80-bit extended
- Non-IEEE graphics and DSP formats: Radiance RGBE shared exponent, R11G11B10F, NVIDIA fp16 in CUDA headers, ARM alternative half-precision
- Decimal and scaled formats in libraries: Python decimal context precisions, Java BigDecimal, IBM Decimal Floating Point (DFP)

## In
- Named standard formats (IEEE 754 interchange and extended formats, with their common short names).
- Hardware, vendor, and historical formats named by their architecture or product (VAX, IBM HFP, Cray, x87).
- ML and graphics formats named by their project or standard (bfloat16, TF32, FP8, R11G11B10F).
- Formats named by their nickname when that is how people say it (half, single, double, quad, posit).

## Out
- Data types and language keywords that merely map to a format: float, double, Float32, f64, `long double` as a C type.
- Library functions, constructors, and config flags (numpy.float32, `-mfp16-format`, torch.bfloat16 as a dtype object).
- Individual values, bit patterns, and constants: 0x3F800000, NaN, Infinity, subnormals, machine epsilon, ULP.
- Rounding modes, exception flags, and operations (round-to-nearest-even, fused multiply-add, denormal flush).
- Fixed-point and integer formats (Q15, Q31, int8 quantization, BCD integers).
- Generic concepts: "floating point," "mantissa," "exponent," "scientific notation."

## Examples
- off-by-one: float, double, half, single
- npe: bfloat16, binary64, decimal128, x87 extended
- leak: TF32, posit, VAX F_floating, IBM HFP
- race: FP8 E4M3, double-double, MXFP4, Burroughs B5000 format
- heisenbug: R11G11B10F, Radiance RGBE, Zilog Z80 BCD-float, Microsoft Binary Format
