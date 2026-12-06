# Scoring: xr-headset (Name a VR or AR headset)

49 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (8%) | 4 | 0 |
| npe | 15 (31%) | 15 | 0 |
| leak | 3 (6%) | 2 | 0 |
| race | 6 (12%) | 3 | 0 |
| heisenbug | 21 (43%) | 25 | 0 |

Same tier as today: 45/49 (92%).

## Off-by-one (4)

Meta Quest 5.2 [4202c 179q 1f 0s 228p], PlayStation VR 5.0* [2757c 0q 0f 0s 20p], Oculus Rift 4.9 [10170c 16q 2f 0s 0p], Apple Vision Pro 4.7 [8127c 212q 0f 0s 0p]

## Null pointer exception (15)

HTC Vive 4.0 [3696c 151q 0f 0s 33p], Google Glass 4.0* [10580c 1570q 2f 0s 228p], Google Cardboard 4.0* [1792c 751q 1f 0s 22p], HoloLens 3.9 [2278c 1485q 0f 0s 76p], Valve Index 3.0* [4847c 0q 0f 0s 0p], Oculus Go 2.9 [1790c 68q 0f 0s 0p], Samsung Gear VR 2.7 [1478c 152q 0f 0s 4p], Snap Spectacles 2.6 [2984c 0q 0f 0s 0p], Magic Leap 2.6 [3973c 15q 0f 0s 0p], Samsung Odyssey 2.5 [0c 0q 0f 0s 20p], Meta smart glasses 2.4 [11861c 0q 0f 0s 0p], Pico 2.2 [2274c 0q 0f 0s 8p], Google Daydream 2.1 [1741c 0q 0f 0s 8p], HP Reverb 2.0 [0c 0q 0f 0s 15p], Steam Frame 1.3 [15086c 0q 0f 0s 0p]

## Memory leak (3)

Xreal 1.7 [0c 3q 0f 0s 199p], Samsung Galaxy XR 1.2 [1592c 0q 0f 0s 29p], Vuzix 1.2 [255c 31q 0f 0s 14p]

## Race condition (6)

Pimax 1.7 [960c 0q 0f 0s 24p], Nintendo Labo VR 1.4 [1622c 0q 0f 0s 2p], Bigscreen Beyond 1.3 [424c 0q 0f 0s 40p], Lynx 0.9 [0c 0q 48f 0s 1p], IVAS 0.3 [2129c 0q 0f 0s 3p], Golden-i 0.3 [88c 0q 0f 0s 24p]

## Heisenbug (21)

Vive Focus 1.8 [0c 0q 0f 0s 0p], Samsung Galaxy Glasses 1.6 [924c 0q 0f 0s 0p], Huawei VR Glass 1.2 [13c 0q 0f 0s 0p], Lenovo Mirage 1.2 [0c 0q 0f 0s 0p], Rokid 1.1 [0c 0q 0f 0s 16p], Ivan Sutherland's head-mounted 3D display 1.1 [860c 0q 0f 0s 0p], Meta Company 1.0 [258c 0q 0f 0s 0p], Epson Moverio 1.0 [12c 5q 0f 0s 1p], Varjo 1.0 [218c 0q 0f 0s 8p], Virtuality 0.7 [844c 0q 0f 0s 0p], CastAR 0.6 [263c 0q 0f 0s 3p], Daqri Smart Helmet 0.6 [102c 0q 0f 0s 1p], Deepoon 0.6 [0c 0q 0f 0s 0p], AntVR 0.5 [55c 0q 0f 0s 0p], EyeTap 0.5 [642c 0q 0f 0s 4p], 3Glasses 0.5 [0c 0q 0f 0s 0p], Project Iris 0.4 [157c 0q 0f 0s 0p], VFX1 Headgear 0.3 [458c 0q 0f 0s 1p], Sensorama 0.3 [439c 0q 0f 0s 0p], VPL EyePhone 0.3 [0c 0q 0f 0s 0p], Q-Warrior 0.2 [39c 0q 0f 0s 0p]

## Recency: lifted one tier by a rise in the last two years

- Steam Frame: Memory leak -> Null pointer exception — hn "steam frame": 0 in the two years to 2024-12, 317 since (230 of them in the last 12 months), by 0 people before and 222 since in 147 threads; wiki Steam_Frame: no recorded readers in 2024-11 under this or a former title, 15,086 a month now
- Samsung Galaxy XR: Race condition -> Memory leak — hn "galaxy xr": 0 in the two years to 2024-12, 40 since (15 of them in the last 12 months), by 0 people before and 29 since in 18 threads; wiki Samsung_Galaxy_XR: no recorded readers in 2024-11 under this or a former title, 1,592 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
