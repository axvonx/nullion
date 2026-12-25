# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: electronic, circuit, component.

## electronic-component

260 candidates; 116 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| switch | 33 | 1948 | 1463 | 0.99 | off-by-one | counts | npe | — |
| transformer | 4 | 1352 | 9880 | 0.95 | off-by-one | counts | npe | — |
| comparator ⚠ counts said off-by-one | 4 | 636 | 16885 | 0.93 | leak | judge (override) | leak | — |
| transistor | 7 | 929 | 478 | 0.93 | off-by-one | counts | off-by-one | — |
| battery | 6 | 342 | 652 | 0.88 | npe | counts | off-by-one | — |
| resolver ⚠ counts said npe | 8 | 72 | 1686 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| LED | 5 | 123 | 788 | 0.81 | npe | counts | off-by-one | — |
| coherer ⚠ counts said npe | 1 | 192 | 1785 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| speaker | 4 | 74 | 569 | 0.75 | npe | counts | npe | — |
| diode | 3 | 307 | 143 | 0.73 | npe | counts | off-by-one | — |
| capacitor | 0 | 470 | 428 | 0.68 | npe | counts | off-by-one | — |
| resistor | 4 | 89 | 139 | 0.68 | npe | counts | off-by-one | — |
| memristor ⚠ counts said npe | 0 | 572 | 279 | 0.67 | race | judge (override) | race | — |
| fuse | 0 | 53 | 1462 | 0.62 | npe | counts | npe | — |
| rectifier | 0 | 186 | 263 | 0.60 | npe | counts | leak | — |
| Vibrator ⚠ counts said npe | 0 | 161 | 240 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| circuit breaker | 0 | 433 | 79 | 0.59 | npe | counts | npe | — |
| relay | 0 | 86 | 275 | 0.56 | npe | counts | npe | — |
| crystal oscillator | 0 | 98 | 229 | 0.56 | leak | counts | leak | — |
| MOSFET | 0 | 346 | 42 | 0.54 | leak | counts | leak | — |
| inductor | 0 | 152 | 80 | 0.53 | leak | counts | npe | — |
| FinFET | 0 | 196 | 41 | 0.51 | leak | counts | race | — |
| op amp | 0 | 96 | 68 | 0.49 | leak | counts | leak | — |
| voltage regulator | 1 | 39 | 45 | 0.49 | leak | counts | race | — |
| Field-effect transistor | 0 | 75 | 68 | 0.48 | leak | counts | leak | — |
| microphone | 0 | 30 | 149 | 0.47 | leak | counts | npe | — |
| solar cell | 0 | 43 | 38 | 0.42 | leak | counts | npe | — |
| High-electron-mobility transistor ⚠ counts said leak | 0 | 121 | 10 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| IGBT | 0 | 91 | 12 | 0.40 | leak | counts | leak | — |
| OLED | 0 | 35 | 33 | 0.40 | leak | counts | leak | — |
| tunnel diode | 0 | 50 | 13 | 0.37 | leak | counts | race | — |
| electrical ballast | 0 | 127 | 4 | 0.37 | leak | counts | race | — |
| supercapacitor | 0 | 24 | 21 | 0.35 | leak | counts | leak | — |
| Thin-film transistor | 0 | 41 | 9 | 0.34 | leak | counts | race | — |
| photodetector | 0 | 12 | 35 | 0.34 | leak | counts | race | — |
| photodiode | 0 | 26 | 15 | 0.34 | leak | counts | race | — |
| avalanche diode | 0 | 23 | 10 | 0.31 | race | counts | race | — |
| BJT | 0 | 30 | 7 | 0.31 | race | counts | leak | — |
| current transformer | 0 | 16 | 13 | 0.31 | race | counts | race | — |
| single-photon avalanche diode | 0 | 22 | 9 | 0.31 | race | counts | heisenbug | — |
| Single-electron transistor | 0 | 91 | 1 | 0.30 | race | counts | heisenbug | — |
| operational transconductance amplifier | 0 | 14 | 13 | 0.30 | race | counts | heisenbug | — |
| resonant tunneling diode | 0 | 21 | 7 | 0.29 | race | counts | heisenbug | — |
| varactor | 0 | 10 | 14 | 0.28 | race | counts | heisenbug | — |
| thermistor | 1 | 7 | 5 | 0.28 | leak | judge | leak | — |
| voltage transformer | 0 | 13 | 10 | 0.28 | race | counts | race | — |
| solenoid ⚠ counts said race | 0 | 4 | 28 | 0.27 | npe | judge (override) | npe | — |
| PIN diode | 0 | 10 | 9 | 0.26 | race | counts | race | — |
| low-dropout regulator | 0 | 19 | 4 | 0.26 | race | counts | race | — |
| JFET | 0 | 13 | 6 | 0.26 | race | counts | leak | — |
| analogue switch | 1 | 8 | 2 | 0.25 | race | judge | race | — |
| Schottky diode | 0 | 16 | 4 | 0.25 | race | counts | leak | — |
| ISFET | 0 | 17 | 3 | 0.24 | race | counts | heisenbug | — |
| Diode bridge | 0 | 13 | 4 | 0.24 | race | counts | race | — |
| Hall-effect sensor | 0 | 7 | 8 | 0.24 | leak | judge | leak | — |
| thermocouple | 1 | 4 | 3 | 0.23 | leak | judge | leak | — |
| thyristor | 0 | 18 | 2 | 0.23 | race | counts | leak | — |
| MESFET | 0 | 24 | 1 | 0.23 | race | counts | heisenbug | — |
| decoupling capacitor | 0 | 7 | 5 | 0.22 | race | judge | race | — |
| Zener diode | 1 | 3 | 2 | 0.21 | leak | judge | leak | — |
| strain gauge | 0 | 5 | 5 | 0.20 | leak | judge | leak | — |
| ultrasonic transducer | 0 | 10 | 2 | 0.20 | heisenbug | counts | race | — |
| potentiometer | 0 | 4 | 6 | 0.20 | leak | judge | leak | — |
| balun | 0 | 7 | 3 | 0.20 | race | judge | race | — |
| laser diode | 0 | 6 | 3 | 0.19 | leak | judge | leak | — |
| triode | 0 | 8 | 2 | 0.19 | race | judge | race | — |
| protective relay | 0 | 1 | 12 | 0.18 | heisenbug | counts | race | — |
| choke | 0 | 3 | 4 | 0.17 | race | judge | race | — |
| pull-up resistor | 2 | 0 | 2 | 0.16 | leak | judge | leak | — |
| limit switch | 0 | 5 | 2 | 0.16 | leak | judge | leak | — |
| load cell | 0 | 2 | 5 | 0.16 | race | judge | race | — |
| silicon photomultiplier | 0 | 7 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| thermostat | 0 | 1 | 8 | 0.16 | leak | judge | leak | — |
| cryotron | 0 | 3 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| piezoelectric sensor | 0 | 4 | 2 | 0.15 | race | judge | race | — |
| floating-gate MOSFET | 0 | 6 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Rogowski coil | 0 | 5 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| voice coil | 0 | 3 | 2 | 0.14 | race | judge | race | — |
| avalanche photodiode | 0 | 3 | 2 | 0.14 | race | judge | race | — |
| electrolytic capacitor | 0 | 2 | 3 | 0.14 | leak | judge | leak | — |
| vacuum tube | 0 | 2 | 3 | 0.14 | race | judge | race | — |
| LDMOS | 0 | 9 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| autotransformer | 0 | 4 | 1 | 0.13 | race | judge | race | — |
| buzzer | 0 | 1 | 4 | 0.13 | npe | judge | npe | — |
| variable capacitor | 0 | 2 | 2 | 0.12 | race | judge | race | — |
| synchro | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| thermopile | 0 | 7 | 0 | 0.12 | race | judge | race | — |
| bolometer | 0 | 7 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| contactor | 0 | 3 | 1 | 0.12 | race | judge | race | — |
| flyback diode | 0 | 3 | 1 | 0.12 | race | judge | race | — |
| rotary encoder | 0 | 1 | 3 | 0.11 | leak | judge | leak | — |
| passive infrared sensor | 0 | 1 | 3 | 0.11 | race | judge | race | — |
| varistor | 0 | 6 | 0 | 0.11 | leak | judge | leak | — |
| barretter | 0 | 0 | 7 | 0.11 | heisenbug | judge | heisenbug | — |
| cathode-ray tube | 2 | 0 | 0 | 0.11 | npe | judge | npe | — |
| microbolometer | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| push-button | 0 | 0 | 6 | 0.10 | npe | judge | npe | — |
| isolation transformer | 0 | 2 | 1 | 0.10 | race | judge | race | — |
| photomultiplier tube | 0 | 1 | 2 | 0.10 | race | judge | race | — |
| optocoupler | 0 | 1 | 2 | 0.10 | leak | judge | leak | — |
| safety relay | 0 | 1 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| vacuum interrupter | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| key switch | 0 | 0 | 4 | 0.09 | leak | judge | leak | — |
| traveling-wave tube | 0 | 3 | 0 | 0.08 | race | judge | race | — |
| Avalanche transistor | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| spark gap | 0 | 3 | 0 | 0.08 | race | judge | race | — |
| chemiresistor | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| phototransistor | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| rotary switch | 0 | 1 | 1 | 0.08 | leak | judge | leak | — |
| 555 timer | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| shunt resistor | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| ceramic capacitor | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| film capacitor | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| step recovery diode | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| tetrode | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| resistance thermometer | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| Heterojunction bipolar transistor | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Gate turn-off thyristor | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ambient light sensor | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| piezoelectric accelerometer | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| photoresistor | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| induction coil | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| TVS diode | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Gunn diode | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| static induction transistor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| pentode | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| magnetron | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| inductive output tube | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| beam deflection tube | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| reed switch | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| float switch | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| ferrite bead | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Darlington transistor | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Tetrode transistor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| MOS-controlled thyristor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| backward-wave oscillator | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| bleeder resistor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Tesla coil | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Helmholtz coil | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| stretch sensor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| latching switch | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| flyback transformer | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Shockley diode | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| selenium rectifier | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| klystron | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| stepping switch | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Point-contact transistor | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Integrated gate-commutated thyristor | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| reed relay | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| monoscope | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| force-sensing resistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| digital potentiometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| trimmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| humistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| resettable fuse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| liquid rheostat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| voltage-controlled resistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tantalum capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| polymer capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| silver mica capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| niobium capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| motor capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vacuum variable capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leyden jar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ignition coil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| linear variable differential transformer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| saturable reactor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| loading coil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMPATT diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BARITT diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| backward diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| constant-current diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| superluminescent diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crystal detector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stabistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| triac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| static induction thyristor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quadrac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| memistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| solaristor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| beam tetrode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pentagrid converter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| compactron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nuvistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| acorn tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gyrotron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| twystron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| krytron | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| thyratron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nixie tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| voltage-regulator tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phototube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Selectron tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| neon lamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mercury-arc valve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| additron tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| double diode triode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIP switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mercury switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| membrane switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thermal cutoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ceramic resonator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golay cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| knife switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| telegraph sounder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trisil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geometric diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unijunction transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Programmable unijunction transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alloy-junction transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grown-junction transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diffused junction transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drift-field transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surface-barrier transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spacistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emitter turn off thyristor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solid-state relay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ignitron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnetic amplifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nonode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dekatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trigatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| magic eye tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crookes tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geissler tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mercury relay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buchholz relay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pellistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rotary variable differential transformer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| string potentiometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| carbon microphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ribbon microphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| force-sensing capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| photoflash capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Williams tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thermophone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rheostat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| photoreflector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| neutristor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| oscillistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| motorized potentiometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trimmer capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| trigger transformer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barkhausen–Kurz tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| centrifugal switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cam switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| touch switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| piezo switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| electric bell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schottky transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pentode transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chemical field-effect transistor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| resistive opto-isolator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crossatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crossed-field amplifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pseudospark switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inertial switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rocker switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): solenoid (counts said race, now npe), memristor (counts said npe, now race), comparator (counts said off-by-one, now leak), High-electron-mobility transistor (counts said leak, now heisenbug), Vibrator (counts said npe, now heisenbug), coherer (counts said npe, now heisenbug), resolver (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## electronic-component
_Name an electronic component_

Works on my machine:
- [ ] Nixie tube
- [ ] memristor
- [ ] varactor
- [ ] thyratron
- [ ] Thyratron
- [ ] Mercury-arc valve
- [ ] Darlington transistor
- [ ] mercury-arc valve
- [ ] unijunction transistor
- [ ] triac
- [ ] klystron
- [ ] photomultiplier tube
- [ ] bolometer
- [ ] strain gauge
- [ ] cathode-ray tube
- [ ] other: 

Bit Flip:
- [ ] krytron
- [ ] nuvistor
- [ ] Selectron tube
- [ ] cryotron
- [ ] Spacistor
- [ ] Magnetic amplifier
- [ ] spacistor
- [ ] selectron tube
- [ ] Trisil
- [ ] coherer
- [ ] humistor
- [ ] chemiresistor
- [ ] sensistor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 11 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 57 |
| merge | done | 34 |
| aliases | done | 62 |
| recall | failed | 38 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## electronic-component
_Name an electronic component_

Works on my machine:
- [ ] Nixie tube
- [ ] memristor
- [ ] varactor
- [ ] thyratron
- [ ] Thyratron
- [ ] Mercury-arc valve
- [ ] Darlington transistor
- [ ] mercury-arc valve
- [ ] unijunction transistor
- [ ] triac
- [ ] klystron
- [ ] photomultiplier tube
- [ ] bolometer
- [ ] strain gauge
- [ ] cathode-ray tube
- [ ] other: 

Bit Flip:
- [ ] krytron
- [ ] nuvistor
- [ ] Selectron tube
- [ ] cryotron
- [ ] Spacistor
- [ ] Magnetic amplifier
- [ ] spacistor
- [ ] selectron tube
- [ ] Trisil
- [ ] coherer
- [ ] humistor
- [ ] chemiresistor
- [ ] sensistor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 11 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 57 |
| merge | done | 34 |
| aliases | done | 62 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): neutristor, oscillistor, crossatron, crossed-field amplifier, pseudospark switch, Geiger-Müller tube.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/electronic-component.md: 3.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:54 UTC (Sonnet; its 23 unsure to Opus, which answered 23; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (137): bleeder resistor, pull-up resistor, decoupling capacitor, synchro, thermophone, stretch sensor, piezoelectric accelerometer, pentode transistor, thermostat, BNC connector, IC socket, LED bar graph, MEMS microphone, MEMS oscillator, OCXO, SAW filter, SMA connector, TCXO, VCXO, YIG filter, ZIF socket, attenuator, banana connector, barrel jack, blade fuse, carbon composition resistor, carbon film resistor, ceramic filter, circulator, common-mode choke, condenser microphone, Crystal filter, Dielectric resonator, Directional coupler, Electret microphone, Fourteen-segment display, Gas discharge tube, Incandescent lamp, Infrared LED, Isolator, Metal film resistor, Paper capacitor, Photodarlington, Photointerrupter, Piezoelectric speaker, Piezoelectric transducer, Pin header, Polypropylene capacitor, Power divider, Pulse transformer, Resistor network, Seven-segment display, Sixteen-segment display, Slow-blow fuse, Surge arrester, Terminal block, Thick film resistor, Toroidal inductor, Vacuum fluorescent display, Variometer, Wirewound resistor, Four-terminal resistor, Antifuse, Ballistic collection transistor, Ballistic deflection transistor, Bifacial solar cell, BioFET, Charactron, Chua's diode, Computron tube, DNA field-effect transistor, NMOS transistor, Dye-sensitized solar cell, EOSFET, Fast-recovery diode, FeFET, Gas-filled tube, Heterojunction solar cell, Heterostructure barrier varactor, Heterostructure-emitter bipolar transistor, Hole accumulation diode, ITFET, Iconoscope, Interband cascade laser, Iron-hydrogen resistor, Josephson diode, Junctionless nanowire transistor, Light-emitting capacitor, Light-emitting transistor, Lr-diode, MOS composite static induction thyristor, Memtransistor, Metal-oxide varistor, Metal–insulator–metal diode, Micropup, Multi-gate field-effect transistor, Multi-junction solar cell, NOMFET, Nanoscale vacuum-channel transistor, Native transistor, Neutron tube, Organic FET, Organic electrochemical transistor, Oxide thin-film transistor, PMOS, Phosphorescent organic light-emitting diode, Photoelectrochemical cell, Planar Hall sensor, Plasmonic solar cell, QFET, Quantum cascade detector, Quantum dot laser, Quantum dot solar cell, Quantum well infrared photodetector, Quantum-cascade laser, Resonant-cavity-enhanced photodetector, SQUID, Schottky junction solar cell, Silicon-controlled switch, Spin transistor, Spin valve, Storage tube, Sutton tube, Synaptic transistor, Thin-film diode, Trochotron, Tunnel field-effect transistor, UMOSFET, Vertical-cavity surface-emitting laser (VCSEL), Video camera tube, Vircator, Water resistor, X-ray tube, Ammeter shunt, ggNMOS, p–n diode, Zero-ohm resistor.
- Folded into an existing answer as an alias (4): Axial-lead resistor -> resistor, MOS transistor -> MOSFET, Potentiometer digital -> digital potentiometer, NMOS -> NMOS transistor.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/electronic-component.md: 8.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-25 10:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: /opt/homebrew/opt/python@3.15/bin/python3.15 timed out after 3600s**

Needs a human look:
- scripts/bank/plans/electronic-component.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (krytron; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/electronic-component.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 388, pass B kept 405 of 4549 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted; skipped: potentiometer (its names match 2 different answers); diode (its names match 2 different answers) |
| head recall | PASS | head 49/50 well-known probe answers playable (98%, bar 80% for claude-sonnet-5-5); all depths 90/91 (99%); 0 Inbox-only, 1 added to the Inbox; misses: Geiger-Muller tube, photomultiplier (design/recall/electronic-component-probe.md) |
| link coverage | PASS | 189/249 answers have an article (1 found now) (76%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 386 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 28 | 28 |
| Memory leak | 47 | 47 |
| Race condition | 103 | 103 |
| Heisenbug | 204 | 204 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/electronic-component.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: krytron**: other: Krytrons are export-controlled nuclear-detonator triggers, and Richard Kelly Smyth was indicted in 1985 for illegally shipping about 800 of them to Israel.
- **Works on my machine: none**: No component is known as the clever in-joke answer; the well-known ones (Nixie tube, memristor, thyratron, varactor) are sincere answers a tech-literate player would type, and the rest are obscure rather than a signal.

Contenders:

- Bit Flip: Williams tube: first: The Williams-Kilburn tube provided the memory for the Manchester Baby, which ran the world's first stored program on 21 June 1948.
- Bit Flip: cryotron: first: Dudley Allen Buck invented the cryotron at MIT in the mid-1950s as a superconducting switch meant for building computers.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## electronic-component
_Name an electronic component_

Works on my machine:
- [ ] Nixie tube
- [ ] memristor
- [ ] varactor
- [ ] thyratron
- [ ] Thyratron
- [ ] Mercury-arc valve
- [ ] Darlington transistor
- [ ] mercury-arc valve
- [ ] unijunction transistor
- [ ] triac
- [ ] klystron
- [ ] photomultiplier tube
- [ ] bolometer
- [ ] strain gauge
- [ ] cathode-ray tube
- [ ] other: 

Bit Flip:
- [ ] krytron
- [ ] nuvistor
- [ ] Selectron tube
- [ ] cryotron
- [ ] Spacistor
- [ ] Magnetic amplifier
- [ ] spacistor
- [ ] selectron tube
- [ ] Trisil
- [ ] coherer
- [ ] humistor
- [ ] chemiresistor
- [ ] sensistor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 11 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 57 |
| merge | done | 34 |
| aliases | failed | 9307 |
| recall | done | 11 |
| links | pending |  |
| precision | done | 7 |
| search | pending |  |
| report | done | 0 |
