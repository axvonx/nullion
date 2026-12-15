# Name a floating-point format
id: floating-point-format · domain: hardware-security-history · status: approved
> a named binary or decimal floating-point number format, standard or vendor-specific.

## Off-by-one
- binary64 | Double-precision floating-point format | double | double precision | IEEE 754 double | IEEE double | fp64 | IEEE 754 binary64 | float64 (auto)

## Works on my machine
- x87 extended | X87 | x87 80-bit extended precision | 80x87 | x87 extended precision | extended
  note: 80 bits, an explicit integer bit, and the reason your double gives different answers at -O0 and -O2.

## Null pointer exception
- binary32 | Single-precision floating-point format | single | single precision | IEEE 754 single | IEEE single | fp32 | IEEE 754 binary32 | float32 (auto)
- binary16 | Half-precision floating-point format | half | half precision | IEEE half | IEEE 754 half | fp16 | IEEE 754 binary16 | float16 | IEEE 754-2008 binary16 (auto)
- MXFP4 (auto)
- NVFP4 | NVIDIA FP4 (auto)

## Memory leak
- bfloat16 | Bfloat16 floating-point format | bf16 | brain float | brain floating point | brain float16 (auto)
- Double-extended | double-extended format (auto)

## Race condition
- binary128 | Quadruple-precision floating-point format | quad precision | IEEE 754 binary128 | Quadruple precision | Quadruple | IEEE 754-2008 binary128 | fp128 (auto)
- MXFP8 (auto)
- FP4 | float4 (auto)
- s10e5 | s10e5 C++ class (auto)
- Binary Integer Decimal (auto)

## Heisenbug
- MXFP6 (auto)
- Type III unum (auto)
- R11G11B10F | R11G11B10_FLOAT (auto)
- Radiance RGBE | RGBE (auto)
- NVIDIA fp16 | NVIDIA fp16 (CUDA headers) (auto)
- ARM alternative half-precision (auto)
- IBM Decimal Floating Point | DFP | IBM DFP (auto)
- PDP-11 floating point (auto)
- UNIVAC 1100 floating point (auto)
- Motorola 68881 extended precision (auto)
- VAX H_floating | VAX H-float (auto)
- Zilog Z80 BCD-float (auto)
- unum type I (auto)
- unum type II (auto)
- PowerPC double-double (auto)
- Turbo Pascal Real48 | Real48 (auto)
- FP24 | FP24 (ATI R300) | ATI FP24 (auto)
- MIL-STD-1750A floating point | MIL-STD-1750A (auto)
- CDC 6600 60-bit floating point | CDC 6600 floating point (auto)
- Apple SANE extended (auto)
- PDP-10 floating point (auto)
- IBM 7094 floating point (auto)
- UNIVAC 1108 floating point (auto)
- Burroughs B6700 floating point (auto)
- decimal128 | Decimal128 floating-point format | IEEE decimal128 | IEEE 754 decimal128 | dec128 (auto)
- TF32 | TensorFloat-32 (auto)
- decimal32 | Decimal32 floating-point format | IEEE 754 decimal32 | IEEE 754-2008 decimal32 | IEEE 754r decimal32 | dec32 (auto)
- decimal64 | Decimal64 floating-point format | IEEE 754 decimal64 | IEEE 754-2008 decimal64 | IEEE 754r decimal64 | dec64 (auto)
- VAX F_floating | VAX F-float (auto)
- posit32 (auto)
- posit16 (auto)
- binary256 | Octuple-precision floating-point format | octuple precision | IEEE 754 binary256 (auto)
- unum | Unum (number format) (auto)
- FP8 E4M3 | E4M3 | __hip_fp8_e4m3 (auto)
- FP8 E5M2 | E5M2 | __hip_fp8_e5m2 (auto)
- Cray floating point (auto)
- double-double (auto)
- Intel 8087 80-bit extended (auto)
- VAX G_floating | VAX G-float (auto)
- VAX D_floating | VAX D-float (auto)
- Burroughs B5000 format (auto)
- posit8 (auto)
- posit64 (auto)
- IBM HFP extended (auto)
- double-single | float-float (auto)
- quad-double (auto)
- IBM HFP | IBM hexadecimal floating-point | Hexadecimal floating point (auto)
- posit (auto)
- FP8 (auto)
- DLFloat (auto)
- PMBus Linear-11 | Linear-11 (auto)
- FP6 | float6 (auto)
- IEEE 754-2008 binary256 (auto)

## Bit Flip
- Microsoft Binary Format | MBF | MS Binary Format
  note: Monte Davidoff, a Harvard student recruited by Bill Gates and Paul Allen, wrote the floating-point math package for the 1975 Altair BASIC, Microsoft's first product, and MBF descends from it.

## Inbox
- Extended precision (long double) (suggested: leak)
- Minifloat | Floating point Reduced precision Minifloat (suggested: race)
- IEEE 754 double-precision (binary64) | IEEE 754 double-precision (suggested: off-by-one)
- IEEE 754 single-precision (binary32) | IEEE 754 single-precision (suggested: off-by-one)
- IEEE 754 binary32 (single precision) | 32-bit floating point (suggested: off-by-one)
- bfloat16 (HIP_R_16BF) | HIP_R_16BF (suggested: race)
- FP16 half precision (HIP_R_16F) | HIP_R_16F (suggested: race)
- FP32 single precision (HIP_R_32F) | HIP_R_32F (suggested: race)
- FP4 E2M1 (HIP_R_4F_E2M1) | HIP_R_4F_E2M1 (suggested: heisenbug)
- FP64 double precision (HIP_R_64F) | HIP_R_64F (suggested: race)
- FP6 E2M3 (HIP_R_6F_E2M3) | HIP_R_6F_E2M3 (suggested: heisenbug)
- FP6 E3M2 (HIP_R_6F_E3M2) | HIP_R_6F_E3M2 (suggested: heisenbug)
- FP8 E4M3 (HIP_R_8F_E4M3) | HIP_R_8F_E4M3 (suggested: leak)
- FP8 E4M3 FNUZ (HIP_R_8F_E4M3_FNUZ) | HIP_R_8F_E4M3_FNUZ (suggested: heisenbug)
- FP8 E5M2 (HIP_R_8F_E5M2) | HIP_R_8F_E5M2 (suggested: leak)
- FP8 E5M2 FNUZ (HIP_R_8F_E5M2_FNUZ) | HIP_R_8F_E5M2_FNUZ (suggested: heisenbug)
- Largenum (suggested: heisenbug)
- IEEE 854-1987 (suggested: race)
