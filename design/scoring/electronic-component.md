# Scoring: electronic-component (Name an electronic component)

242 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 23 (10%) | 14 | 0 |
| leak | 20 (8%) | 45 | 0 |
| race | 44 (18%) | 72 | 0 |
| heisenbug | 152 (63%) | 108 | 0 |

Same tier as today: 140/242 (58%).

## Off-by-one (3)

resistor 7.0* [9611c 0q 1f 0s 0p], capacitor 6.0* [21035c 0q 0f 0s 0p], transistor 4.6 [29172c 0q 3f 0s 0p]

## Null pointer exception (23)

LED 4.2 [20858c 0q 0f 0s 0p], transformer 4.0* [17181c 0q 4f 0s 0p], diode 3.1 [14048c 0q 1f 0s 0p], switch 3.0* [6190c 1635q 3f 0s 0p], speaker 2.9 [0c 688q 0f 0s 0p], OLED 2.9 [17500c 2q 0f 0s 0p], battery 2.8 [0c 0q 2f 0s 0p], push-button 2.7 [1418c 0q 0f 0s 0p], crystal oscillator 2.7 [6398c 0q 0f 0s 0p], voltage regulator 2.7 [3599c 0q 0f 0s 0p], buzzer 2.6 [1083c 0q 6f 0s 0p], cathode-ray tube 2.5 [22017c 0q 0f 0s 0p], microphone 2.4 [12848c 0q 0f 0s 0p], MOSFET 2.4 [22767c 0q 0f 0s 0p], fuse 2.4 [4741c 0q 0f 0s 0p], relay 2.3 [8170c 0q 2f 0s 0p], DIP switch 2.3 [1871c 0q 0f 0s 0p], op amp 2.2 [10909c 0q 0f 0s 0p], key switch 2.1 [109c 0q 0f 0s 0p], Field-effect transistor 2.1 [7385c 0q 0f 0s 0p], Zener diode 2.1 [6599c 0q 0f 0s 0p], electrolytic capacitor 2.0 [2950c 0q 4f 0s 0p], vacuum tube 2.0 [13955c 0q 4f 0s 0p]

## Memory leak (20)

555 timer 2.0 [7828c 0q 0f 0s 0p], BJT 1.9 [9913c 0q 0f 0s 0p], inductor 1.9 [8729c 0q 1f 0s 0p], solar cell 1.8 [7203c 0q 0f 0s 0p], potentiometer 1.8 [7043c 0q 0f 0s 0p], supercapacitor 1.6 [5592c 0q 0f 0s 0p], Schottky diode 1.6 [5832c 0q 0f 0s 0p], solenoid 1.5 [9881c 0q 0f 0s 0p], rectifier 1.5 [8134c 0q 0f 0s 0p], circuit breaker 1.5 [7939c 392q 0f 0s 0p], ferrite bead 1.5 [7180c 0q 0f 0s 0p], Hall-effect sensor 1.4 [7560c 0q 0f 0s 0p], thermistor 1.4 [6196c 0q 0f 0s 0p], Nixie tube 1.3 [5487c 0q 0f 0s 0p], thermocouple 1.1 [8969c 0q 0f 0s 0p], thyristor 1.0 [5138c 0q 0f 0s 0p], IGBT 1.0 [6176c 0q 0f 0s 0p], magnetron 0.8 [8663c 0q 0f 0s 0p], memristor 0.8 [7196c 0q 0f 0s 0p], Leyden jar 0.4 [6309c 0q 0f 0s 0p]

## Race condition (44)

ceramic capacitor 2.0 [2433c 0q 0f 0s 0p], Diode bridge 2.0 [2763c 0q 0f 0s 0p], comparator 1.6 [2791c 0q 2f 0s 0p], photoresistor 1.6 [2399c 0q 0f 0s 0p], passive infrared sensor 1.6 [3136c 0q 0f 0s 0p], flyback diode 1.6 [3074c 0q 0f 0s 0p], optocoupler 1.5 [2586c 0q 0f 0s 0p], photodiode 1.4 [3897c 0q 0f 0s 0p], laser diode 1.4 [3236c 0q 0f 0s 0p], neon lamp 1.4 [1625c 0q 0f 0s 0p], isolation transformer 1.3 [1896c 0q 0f 0s 0p], low-dropout regulator 1.3 [3240c 0q 0f 0s 0p], tantalum capacitor 1.3 [2343c 0q 0f 0s 0p], reed switch 1.2 [2481c 0q 0f 0s 0p], FinFET 1.2 [2711c 0q 0f 0s 0p], piezoelectric sensor 1.1 [2568c 0q 0f 0s 0p], Solid-state relay 1.1 [2243c 0q 0f 0s 0p], JFET 1.0 [2717c 0q 0f 0s 0p], TVS diode 1.0 [2857c 0q 0f 0s 0p], choke 0.9 [1860c 0q 0f 0s 0p], electrical ballast 0.9 [3475c 0q 1f 0s 0p], contactor 0.8 [2284c 0q 0f 0s 0p], load cell 0.8 [2073c 0q 0f 0s 0p], resistance thermometer 0.8 [2541c 0q 0f 0s 0p], varistor 0.8 [3331c 0q 0f 0s 0p], Point-contact transistor 0.7 [1945c 0q 0f 0s 0p], tunnel diode 0.7 [1652c 0q 0f 0s 0p], flyback transformer 0.7 [1761c 0q 0f 0s 0p], strain gauge 0.7 [3081c 0q 0f 0s 0p], balun 0.7 [2736c 0q 1f 0s 0p], ignition coil 0.7 [3741c 0q 0f 0s 0p], triode 0.6 [2004c 0q 2f 0s 0p], floating-gate MOSFET 0.6 [1902c 0q 0f 0s 0p], current transformer 0.6 [1995c 0q 0f 0s 0p], klystron 0.5 [3177c 0q 1f 0s 0p], crystal detector 0.5 [2893c 0q 0f 0s 0p], mercury-arc valve 0.4 [2785c 0q 0f 0s 0p], photomultiplier tube 0.4 [3110c 0q 0f 0s 0p], thyratron 0.4 [1549c 0q 0f 0s 0p], Crookes tube 0.3 [2162c 0q 0f 0s 0p], traveling-wave tube 0.3 [1884c 0q 0f 0s 0p], High-electron-mobility transistor 0.3 [1527c 0q 0f 0s 0p], linear variable differential transformer 0.2 [2204c 0q 0f 0s 0p], bolometer 0.1 [1564c 0q 0f 0s 0p]

## Heisenbug (152)

ambient light sensor 1.8 [0c 0q 0f 0s 0p], rocker switch 1.7 [0c 0q 0f 0s 0p], rotary encoder 1.7 [0c 0q 0f 0s 0p], rotary switch 1.6 [388c 0q 0f 0s 0p], touch switch 1.6 [225c 0q 0f 0s 0p], piezo switch 1.6 [163c 0q 0f 0s 0p], trimmer 1.4 [0c 0q 0f 0s 0p], limit switch 1.3 [1087c 0q 0f 0s 0p], ceramic resonator 1.3 [326c 0q 0f 0s 0p], phototransistor 1.3 [0c 0q 0f 0s 0p], photodetector 1.3 [1404c 0q 0f 0s 0p], latching switch 1.3 [229c 0q 0f 0s 0p], Thin-film transistor 1.2 [1153c 0q 0f 0s 0p], resettable fuse 1.2 [1111c 0q 0f 0s 0p], photoflash capacitor 1.2 [253c 0q 0f 0s 0p], shunt resistor 1.2 [0c 0q 0f 0s 0p], membrane switch 1.2 [249c 0q 0f 0s 0p], force-sensing resistor 1.1 [420c 0q 0f 0s 0p], mercury switch 1.1 [1196c 0q 0f 0s 0p], thermal cutoff 1.1 [587c 0q 0f 0s 0p], resolver 1.1 [962c 0q 0f 0s 0p], rheostat 1.1 [0c 0q 0f 0s 0p], polymer capacitor 1.1 [498c 0q 0f 0s 0p], ultrasonic transducer 1.0 [1163c 0q 0f 0s 0p], film capacitor 1.0 [1403c 0q 0f 0s 0p], analogue switch 1.0 [297c 0q 0f 0s 0p], digital potentiometer 1.0 [593c 0q 0f 0s 0p], Darlington transistor 1.0 [979c 0q 0f 0s 0p], reed relay 1.0 [610c 0q 0f 0s 0p], electric bell 1.0 [658c 0q 0f 0s 0p], Vibrator 0.9 [527c 0q 0f 0s 0p], photoreflector 0.9 [0c 0q 0f 0s 0p], triac 0.9 [0c 0q 0f 0s 0p], trimmer capacitor 0.9 [451c 0q 0f 0s 0p], variable capacitor 0.9 [907c 0q 0f 0s 0p], cam switch 0.9 [144c 0q 0f 0s 0p], motor capacitor 0.8 [1014c 0q 0f 0s 0p], voltage transformer 0.8 [0c 0q 0f 0s 0p], Diffused junction transistor 0.8 [486c 0q 0f 0s 0p], nonode 0.8 [47c 0q 0f 0s 0p], knife switch 0.7 [489c 0q 0f 0s 0p], Unijunction transistor 0.7 [669c 0q 0f 0s 0p], safety relay 0.7 [185c 0q 0f 0s 0p], Grown-junction transistor 0.7 [174c 0q 0f 0s 0p], PIN diode 0.7 [1431c 0q 0f 0s 0p], magic eye tube 0.7 [1104c 0q 1f 0s 0p], quadrac 0.7 [113c 0q 0f 0s 0p], motorized potentiometer 0.7 [129c 0q 0f 0s 0p], voice coil 0.7 [987c 0q 0f 0s 0p], force-sensing capacitor 0.6 [51c 0q 0f 0s 0p], mercury relay 0.6 [0c 0q 0f 0s 0p], protective relay 0.6 [834c 0q 0f 0s 0p], float switch 0.6 [710c 0q 0f 0s 0p], phototube 0.6 [345c 0q 0f 0s 0p], silver mica capacitor 0.6 [406c 0q 0f 0s 0p], carbon microphone 0.6 [0c 0q 0f 0s 0p], diac 0.6 [879c 0q 0f 0s 0p], loading coil 0.6 [0c 0q 0f 0s 0p], varactor 0.6 [1288c 0q 0f 0s 0p], constant-current diode 0.6 [353c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
