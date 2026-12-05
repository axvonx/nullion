# Scoring: xr-headset (Name a VR or AR headset)

49 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (8%) | 3 | 0 |
| npe | 15 (31%) | 6 | 0 |
| leak | 2 (4%) | 16 | 0 |
| race | 3 (6%) | 13 | 0 |
| heisenbug | 25 (51%) | 11 | 0 |

Same tier as today: 19/49 (39%).

## Off-by-one (4)

Meta Quest 5.2 [4202c 179q 1f 0s], PlayStation VR 5.0* [2757c 0q 0f 0s], Oculus Rift 4.9 [10170c 16q 2f 0s], Apple Vision Pro 4.7 [8127c 212q 0f 0s]

## Null pointer exception (15)

HTC Vive 4.0 [3696c 151q 0f 0s], Google Glass 4.0* [10580c 1570q 2f 0s], Google Cardboard 4.0* [1792c 751q 1f 0s], HoloLens 3.9 [2278c 1485q 0f 0s], Valve Index 3.0* [4847c 0q 0f 0s], Oculus Go 2.9 [1790c 68q 0f 0s], Samsung Gear VR 2.7 [1478c 152q 0f 0s], Snap Spectacles 2.6 [2984c 0q 0f 0s], Magic Leap 2.6 [3973c 15q 0f 0s], Samsung Odyssey 2.5 [0c 0q 0f 0s], Meta smart glasses 2.4 [11861c 0q 0f 0s], Pico 2.2 [2274c 0q 0f 0s], Google Daydream 2.1 [1741c 0q 0f 0s], HP Reverb 2.0 [0c 0q 0f 0s], Steam Frame 1.3 [15086c 0q 0f 0s]

## Memory leak (2)

Samsung Galaxy XR 1.2 [1592c 0q 0f 0s], Vuzix 1.2 [255c 31q 0f 0s]

## Race condition (3)

Nintendo Labo VR 1.4 [1622c 0q 0f 0s], Lynx 0.9 [0c 0q 48f 0s], IVAS 0.3 [2129c 0q 0f 0s]

## Heisenbug (25)

Vive Focus 1.8 [0c 0q 0f 0s], Pimax 1.7 [960c 0q 0f 0s], Xreal 1.7 [0c 3q 0f 0s], Samsung Galaxy Glasses 1.6 [924c 0q 0f 0s], Bigscreen Beyond 1.3 [424c 0q 0f 0s], Huawei VR Glass 1.2 [13c 0q 0f 0s], Lenovo Mirage 1.2 [0c 0q 0f 0s], Rokid 1.1 [0c 0q 0f 0s], Ivan Sutherland's head-mounted 3D display 1.1 [860c 0q 0f 0s], Meta Company 1.0 [258c 0q 0f 0s], Epson Moverio 1.0 [12c 5q 0f 0s], Varjo 1.0 [218c 0q 0f 0s], Virtuality 0.7 [844c 0q 0f 0s], CastAR 0.6 [263c 0q 0f 0s], Daqri Smart Helmet 0.6 [102c 0q 0f 0s], Deepoon 0.6 [0c 0q 0f 0s], AntVR 0.5 [55c 0q 0f 0s], EyeTap 0.5 [642c 0q 0f 0s], 3Glasses 0.5 [0c 0q 0f 0s], Project Iris 0.4 [157c 0q 0f 0s], VFX1 Headgear 0.3 [458c 0q 0f 0s], Sensorama 0.3 [439c 0q 0f 0s], VPL EyePhone 0.3 [0c 0q 0f 0s], Golden-i 0.3 [88c 0q 0f 0s], Q-Warrior 0.2 [39c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- Samsung Galaxy XR: Race condition -> Memory leak — hn "galaxy xr": 0 in the two years to 2024-12, 40 since (15 of them in the last 12 months), by 0 people before and 29 since in 18 threads; wiki Samsung_Galaxy_XR: no recorded readers in 2024-11 under this or a former title, 1,592 a month now
- Steam Frame: Memory leak -> Null pointer exception — hn "steam frame": 0 in the two years to 2024-12, 312 since (229 of them in the last 12 months), by 0 people before and 219 since in 147 threads; wiki Steam_Frame: no recorded readers in 2024-11 under this or a former title, 15,086 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
