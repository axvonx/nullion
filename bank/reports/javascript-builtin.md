# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: JavaScript, ECMAScript.

## javascript-builtin

309 candidates; 247 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| with ⚠ counts said off-by-one | 1 | 159 | 689 | 1.00 | race | judge (override) | race | — |
| Function | 0 | 45 | 196 | 0.78 | npe | counts | off-by-one | — |
| difference ⚠ counts said npe | 1 | 4 | 194 | 0.75 | race | judge (override) | race | — |
| Object | 0 | 46 | 112 | 0.74 | npe | counts | off-by-one | — |
| find | 0 | 14 | 214 | 0.67 | npe | counts | npe | — |
| at | 0 | 11 | 273 | 0.66 | npe | counts | leak | — |
| includes | 1 | 1 | 218 | 0.66 | npe | counts | npe | — |
| some | 1 | 1 | 102 | 0.60 | npe | counts | npe | — |
| Object.create | 0 | 11 | 117 | 0.60 | npe | counts | npe | — |
| fixed ⚠ counts said npe | 0 | 10 | 83 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| Reflect.construct ⚠ counts said npe | 0 | 8 | 102 | 0.56 | race | judge (override) | race | — |
| Set | 0 | 5 | 153 | 0.55 | leak | counts | npe | — |
| JSON ⚠ counts said leak | 0 | 12 | 46 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| keys ⚠ counts said leak | 0 | 7 | 84 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| search | 0 | 10 | 49 | 0.53 | leak | counts | leak | — |
| reduce | 0 | 3 | 118 | 0.49 | leak | counts | npe | — |
| Map | 0 | 7 | 41 | 0.48 | leak | counts | npe | — |
| has | 0 | 1 | 267 | 0.47 | leak | counts | npe | — |
| Proxy | 0 | 13 | 14 | 0.47 | leak | counts | leak | — |
| match | 0 | 4 | 58 | 0.46 | leak | counts | npe | — |
| Symbol | 0 | 9 | 17 | 0.45 | leak | counts | npe | — |
| values | 0 | 4 | 47 | 0.45 | leak | counts | npe | — |
| filter | 0 | 6 | 28 | 0.44 | leak | counts | npe | — |
| Math | 1 | 2 | 5 | 0.44 | off-by-one | judge | off-by-one | — |
| String ⚠ counts said leak | 0 | 5 | 29 | 0.43 | off-by-one | judge (override) | off-by-one | — |
| Error ⚠ counts said leak | 0 | 2 | 80 | 0.43 | off-by-one | judge (override) | off-by-one | — |
| small ⚠ counts said leak | 0 | 3 | 50 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Promise | 0 | 3 | 40 | 0.41 | leak | counts | npe | — |
| link ⚠ counts said leak | 0 | 3 | 37 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Number ⚠ counts said leak | 0 | 1 | 98 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| add | 0 | 3 | 27 | 0.38 | leak | counts | npe | — |
| Math.random | 0 | 3 | 25 | 0.38 | leak | counts | npe | — |
| Iterator | 0 | 2 | 31 | 0.36 | leak | counts | leak | — |
| Array ⚠ counts said leak | 0 | 3 | 15 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| Reflect | 0 | 1 | 30 | 0.32 | race | counts | leak | — |
| Promise.resolve ⚠ counts said race | 0 | 1 | 28 | 0.31 | npe | judge (override) | npe | — |
| size | 0 | 0 | 65 | 0.30 | race | counts | leak | — |
| every ⚠ counts said race | 0 | 0 | 57 | 0.29 | npe | judge (override) | npe | — |
| eval | 0 | 4 | 4 | 0.28 | npe | judge | npe | — |
| Object.assign ⚠ counts said race | 0 | 1 | 18 | 0.28 | npe | judge (override) | npe | — |
| split ⚠ counts said race | 0 | 1 | 17 | 0.28 | npe | judge (override) | npe | — |
| Atomics.exchange | 0 | 1 | 17 | 0.28 | race | counts | heisenbug | — |
| reverse ⚠ counts said race | 0 | 1 | 16 | 0.28 | npe | judge (override) | npe | — |
| normalize | 0 | 1 | 15 | 0.27 | race | counts | race | — |
| length ⚠ counts said race | 0 | 1 | 15 | 0.27 | npe | judge (override) | npe | — |
| fill ⚠ counts said race | 0 | 1 | 13 | 0.26 | npe | judge (override) | npe | — |
| Intl.Segmenter | 0 | 1 | 13 | 0.26 | race | counts | heisenbug | — |
| replace ⚠ counts said race | 0 | 0 | 32 | 0.25 | npe | judge (override) | npe | — |
| Atomics | 0 | 2 | 5 | 0.24 | race | judge | race | — |
| escape | 0 | 2 | 4 | 0.23 | heisenbug | judge | heisenbug | — |
| shift ⚠ counts said heisenbug | 0 | 0 | 19 | 0.21 | npe | judge (override) | npe | — |
| slice | 0 | 1 | 6 | 0.21 | npe | judge | npe | — |
| big | 0 | 1 | 6 | 0.21 | heisenbug | judge | heisenbug | — |
| sub | 0 | 0 | 17 | 0.21 | heisenbug | counts | heisenbug | — |
| delete | 0 | 1 | 5 | 0.20 | leak | judge | leak | — |
| Temporal ⚠ counts said heisenbug | 0 | 0 | 15 | 0.20 | leak | judge (override) | leak | — |
| entries ⚠ counts said heisenbug | 0 | 0 | 15 | 0.20 | npe | judge (override) | npe | — |
| Date ⚠ counts said heisenbug | 0 | 0 | 14 | 0.19 | npe | judge (override) | npe | — |
| clear ⚠ counts said heisenbug | 0 | 0 | 12 | 0.18 | leak | judge (override) | leak | — |
| buffer | 0 | 0 | 9 | 0.16 | race | judge | race | — |
| repeat | 0 | 0 | 9 | 0.16 | leak | judge | leak | — |
| intersection | 0 | 0 | 8 | 0.16 | race | judge | race | — |
| join | 0 | 0 | 6 | 0.14 | npe | judge | npe | — |
| push | 0 | 0 | 6 | 0.14 | npe | judge | npe | — |
| Promise.reject | 0 | 0 | 5 | 0.13 | npe | judge | npe | — |
| Object.freeze | 0 | 1 | 1 | 0.12 | npe | judge | npe | — |
| SharedArrayBuffer | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| flat | 0 | 0 | 4 | 0.12 | leak | judge | leak | — |
| anchor | 0 | 0 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| pop | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| sort | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Boolean | 0 | 0 | 2 | 0.08 | off-by-one | judge | off-by-one | — |
| blink | 0 | 0 | 2 | 0.08 | bitflip | pin | heisenbug | — |
| strike | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Atomics.and | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Atomics.notify | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| NaN | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Uint8Array | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| WeakRef | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| undefined | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| splice | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| substring | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| trim | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| substr | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| union | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Object.is | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Array.from | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| AggregateError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArrayBuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AsyncFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsyncGeneratorFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeneratorFunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BigInt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DataView ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DisposableStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsyncDisposableStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuppressedError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FinalizationRegistry ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Infinity ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RegExp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TypedArray ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WeakMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WeakSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| decodeURI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| decodeURIComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| encodeURI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| encodeURIComponent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isFinite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isNaN ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| parseFloat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| parseInt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| globalThis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TypeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RangeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SyntaxError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ReferenceError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EvalError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| URIError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unescape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symbol.iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Symbol.unscopables ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symbol.toPrimitive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Symbol.toStringTag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Symbol.species ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| concat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| copyWithin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| findIndex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| findLast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| findLastIndex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flatMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| forEach ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| indexOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lastIndexOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| reduceRight ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toLocaleString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toReversed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toSorted ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toSpliced ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| unshift ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| subarray ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| byteLength ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| byteOffset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| charAt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| charCodeAt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| codePointAt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| endsWith ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isWellFormed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| localeCompare ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| matchAll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| padEnd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| padStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| replaceAll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| startsWith ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| toLocaleLowerCase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toLocaleUpperCase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toLowerCase ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| toUpperCase ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| toWellFormed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trimEnd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| trimStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| valueOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bold ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fontcolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fontsize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| italics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getDay ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getFullYear ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getHours ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getMilliseconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getMinutes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getMonth ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getSeconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getTimezoneOffset ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCDay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getUTCFullYear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCHours ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCMilliseconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getUTCMinutes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCMonth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getUTCSeconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setFullYear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setHours ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setMilliseconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setMinutes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setMonth ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setSeconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setUTCDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCFullYear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCHours ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCMilliseconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCMinutes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCMonth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setUTCSeconds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toDateString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toISOString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toJSON ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toLocaleDateString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toLocaleTimeString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| toTimeString ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toUTCString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isDisjointFrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| isSubsetOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| isSupersetOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| symmetricDifference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Object.defineProperties ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.defineProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Object.fromEntries ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.getOwnPropertyDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.getOwnPropertyDescriptors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.getOwnPropertyNames ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.getOwnPropertySymbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.getPrototypeOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.groupBy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.hasOwn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.isExtensible ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.isFrozen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.isSealed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.preventExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Object.seal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object.setPrototypeOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.E ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.LN10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.LN2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.LOG10E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.LOG2E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.PI ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.SQRT1_2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.SQRT2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.abs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.acos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.acosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.asin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.asinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.atan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.atan2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.atanh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.cbrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.ceil ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.clz32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.cos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.cosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.exp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.expm1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.f16round ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.floor ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.fround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.hypot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.imul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.log ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.log10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.log1p ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math.log2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.min ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.pow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.round ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.sin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.sinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.sqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math.tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Math.tanh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math.trunc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Promise.all ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Promise.allSettled ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Promise.any ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Promise.race ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Promise.try ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Promise.withResolvers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.apply ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Reflect.deleteProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.get ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Reflect.ownKeys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.compareExchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atomics.isLockFree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atomics.load ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.or ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.wait ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.waitAsync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atomics.xor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intl.Collator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intl.DateTimeFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intl.DisplayNames ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intl.DurationFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intl.ListFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intl.Locale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intl.NumberFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intl.PluralRules ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intl.RelativeTimeFormat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.defineProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.getOwnPropertyDescriptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.getPrototypeOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reflect.has ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Reflect.isExtensible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reflect.preventExtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reflect.setPrototypeOf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.add ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atomics.sub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Array.isArray ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getYear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Array (counts said leak, now off-by-one), Date (counts said heisenbug, now npe), Error (counts said leak, now off-by-one), JSON (counts said leak, now off-by-one), Number (counts said leak, now off-by-one), String (counts said leak, now off-by-one), Temporal (counts said heisenbug, now leak), entries (counts said heisenbug, now npe), every (counts said race, now npe), fill (counts said race, now npe), keys (counts said leak, now off-by-one), reverse (counts said race, now npe), shift (counts said heisenbug, now npe), with (counts said off-by-one, now race), replace (counts said race, now npe), split (counts said race, now npe), fixed (counts said npe, now heisenbug), link (counts said leak, now heisenbug), small (counts said leak, now heisenbug), clear (counts said heisenbug, now leak), difference (counts said npe, now race), Object.assign (counts said race, now npe), Promise.resolve (counts said race, now npe), Reflect.construct (counts said npe, now race), length (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:06 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/javascript-builtin.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (blink; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/javascript-builtin.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 313, pass B kept 303 of 654 harvested lines |
| obvious coverage | PASS | 50/50 obvious answers accepted |
| head recall | PASS | head 21/21 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 104/114 (91%); 0 Inbox-only, 10 added to the Inbox; misses: Float64Array, Number.isInteger, Array.fromAsync, String.raw, Symbol.asyncIterator, __proto__, toGMTString, __defineGetter__, __lookupGetter__, setYear (design/recall/javascript-builtin-probe.md) |
| link coverage | WARN | 49/311 answers have an article (49 found now) (16%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 311 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 68 | 68 |
| Memory leak | 103 | 103 |
| Race condition | 80 | 80 |
| Heisenbug | 49 | 49 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/javascript-builtin.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: blink**: oddity: The spec mandates String.prototype.blink, which wraps a string in the Netscape <blink> tag that modern browsers no longer animate.
- **Works on my machine: none**: Proxy, Reflect, WeakRef and WeakMap are admired and well known, so typing them signals nothing, and Atomics has no named in-joke reputation; nothing clearly passes all three tests.

Contenders:

- Bit Flip: flat: other: It was meant to be named flatten, but MooTools' incompatible Array.prototype.flatten broke websites, so TC39 renamed it flat after the 'smooshgate' joke proposal to call it smoosh (2018).
- Bit Flip: getYear: cautionary: Date.prototype.getYear returns the year minus 1900, so it returns 100 for the year 2000, which made it a classic Y2K bug source and led to getFullYear replacing it.
- Works on my machine: NaN: The NaN !== NaN meme is the crowd's favourite JavaScript joke, but most tech-literate players would type it sincerely as a global value.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## javascript-builtin
_Name a JavaScript built-in_

Works on my machine:
- [ ] Proxy
- [ ] Atomics
- [ ] WeakRef
- [ ] Reflect
- [ ] WeakMap
- [ ] other: 

Bit Flip:
- [ ] escape
- [ ] copyWithin
- [ ] SuppressedError
- [ ] clz32
- [ ] blink
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 40 |
| harvest | done | 4 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 37 |
| aliases | done | 62 |
| recall | done | 51 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Float64Array, Number.isInteger, Array.fromAsync, String.raw, Symbol.asyncIterator, __proto__, Date.prototype.toGMTString, Object.prototype.__defineGetter__, Object.prototype.__lookupGetter__, Date.prototype.setYear.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/javascript-builtin.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:00 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (70): Array.of, ArrayBuffer.isView, ArrayBuffer.prototype.resize, ArrayBuffer.prototype.transfer, BigInt64Array, DataView.prototype.getBigInt64, DataView.prototype.getFloat32, DataView.prototype.getInt8, DataView.prototype.getUint8, DataView.prototype.setFloat64, DataView.prototype.setUint16, Date.now, Error.isError, Float32Array, Function.prototype.bind, Function.prototype.call, Generator.prototype.next, Generator.prototype.return, Generator.prototype.throw, Int8Array, Intl.DateTimeFormat.prototype.formatRange, Intl.DateTimeFormat.prototype.formatRangeToParts, Intl.DateTimeFormat.prototype.formatToParts, Intl.DateTimeFormat.prototype.resolvedOptions, Intl.DateTimeFormat.supportedLocalesOf, Intl.Locale.prototype.maximize, Intl.Locale.prototype.minimize, Intl.PluralRules.prototype.selectRange, Intl.Segmenter.prototype.segment, Intl.getCanonicalLocales, Intl.supportedValuesOf, Iterator.from, Iterator.prototype.drop, Iterator.prototype.flatMap, Iterator.prototype.forEach, Iterator.prototype.reduce, Iterator.prototype.take, Iterator.prototype.toArray, JSON.rawJSON, Map.groupBy, Map.prototype.forEach, Number.EPSILON, Number.MAX_SAFE_INTEGER, Number.isSafeInteger, Number.prototype.toFixed, Number.prototype.toPrecision, Object.prototype.__defineSetter__, Object.prototype.__lookupSetter__, Object.prototype.hasOwnProperty, Object.prototype.isPrototypeOf, Promise.prototype.finally, Promise.prototype.then, RegExp.escape, RegExp.prototype.compile, RegExp.prototype.exec, SharedArrayBuffer.prototype.grow, String.fromCharCode, Symbol.for, Symbol.hasInstance, Symbol.isConcatSpreadable, Symbol.keyFor, Uint8Array.fromBase64, Uint8Array.fromHex, Uint8ClampedArray, Object.prototype.propertyIsEnumerable, FinalizationRegistry.prototype.register, Intl.Collator.supportedLocalesOf, Uint8Array.prototype.toBase64, FinalizationRegistry.prototype.unregister, Symbol.dispose.
- Folded into an existing answer as an alias (5): __defineSetter__ -> Object.prototype.__defineSetter__, compile -> RegExp.prototype.compile, drop -> Iterator.prototype.drop, exec -> RegExp.prototype.exec, finally -> Promise.prototype.finally.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-builtin.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
