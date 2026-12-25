# Scoring: killed-by-google (Name a Google product that was shut down)

292 answers (Bit Flip and Works on my machine left out); 22 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (2%) | 6 | 0 |
| npe | 39 (13%) | 39 | 0 |
| leak | 23 (8%) | 23 | 0 |
| race | 10 (3%) | 10 | 0 |
| heisenbug | 214 (73%) | 214 | 0 |

Same tier as today: 292/292 (100%).

## Off-by-one (6)

Stadia 7.0* [0c 0q 0f 0s 0p], Google+ 5.5 [24733c 4157q 0f 0s 0p], Orkut 5.0* [15620c 0q 0f 0s 0p], Google Talk 5.0* [1727c 394q 1f 1s 0p], Google Now 5.0* [0c 149q 0f 0s 0p], Google Reader 4.9 [1785c 185q 7f 419s 0p]

## Null pointer exception (39)

Google Hangouts 4.3 [4651c 685q 0f 0s 0p], Picasa 4.3 [2110c 536q 0f 0s 0p], Google Glass 4.2 [10580c 1570q 2f 0s 0p], Google Inbox 4.0 [0c 287q 0f 0s 0p], Google Nexus 4.0* [5050c 25q 0f 0s 0p], Google Play Music 4.0* [3685c 49q 0f 0s 0p], Google URL Shortener 4.0* [879c 146q 0f 0s 0p], iGoogle 4.0* [873c 54q 0f 0s 0p], Google Code 4.0* [0c 365q 0f 0s 0p], Google Code Jam 4.0* [0c 0q 0f 0s 0p], Google Wave 3.3 [5176c 99q 3f 0s 0p], Google Duo 3.0* [2076c 9q 0f 0s 0p], AngularJS 3.0* [2058c 262737q 3f 0s 0p], Google Buzz 2.9 [1089c 33q 2f 0s 0p], Universal Analytics 2.7 [0c 562q 0f 0s 0p], Google Podcasts 2.7 [774c 137q 0f 0s 0p], Google Toolbar 2.7 [547c 21q 0f 0s 0p], Google Cloud Print 2.6 [263c 218q 1f 346s 0p], Google Allo 2.6 [906c 1q 1f 0s 0p], Chrome Apps 2.5 [0c 0q 0f 0s 0p], Google Bookmarks 2.5 [0c 29q 1f 0s 0p], Google Code Search 2.5 [0c 0q 0f 0s 0p], Google Desktop 2.5 [1216c 4445q 0f 0s 0p], Google Domains 2.4 [556c 32q 0f 0s 0p], Backup and Sync 2.4 [0c 0q 0f 0s 0p], Freebase 2.3 [0c 656q 0f 0s 0p], Google TV 2.3 [2076c 487q 1f 0s 0p], Google Labs 2.3 [1632c 0q 0f 0s 0p], Gears 2.3 [0c 95q 0f 0s 0p], Hangouts on Air 2.3 [0c 0q 0f 0s 0p], Google Video 2.2 [2684c 2q 0f 0s 0p], Jamboard 2.2 [813c 0q 0f 0s 0p], Google Flu Trends 2.2 [0c 0q 0f 0s 0p], Project Loon 2.1 [0c 0q 1f 0s 0p], Pixelbook 2.1 [2279c 0q 0f 0s 0p], Google Checkout 2.0 [0c 366q 0f 0s 0p], Google Dictionary 2.0 [0c 0q 0f 0s 0p], Google Lively 1.0 [265c 0q 2f 20335s 0p]^, Google Chromecast 0.7 [12444c 2161q 0f 0s 0p]^

## Memory leak (23)

Google Latitude 2.0 [0c 93q 0f 0s 0p], Google Earth Plugin 1.8 [0c 492q 0f 0s 0p], Google Refine 1.8 [0c 411q 8f 0s 0p], Panoramio 1.8 [0c 43q 0f 0s 0p], Google Optimize 1.8 [198c 168q 0f 0s 0p], Google Fusion Tables 1.7 [0c 1343q 0f 0s 0p], Google Cardboard 1.7 [1792c 751q 1f 0s 0p], Google Chrome Frame 1.7 [0c 103q 0f 0s 0p], Google Native Client 1.6 [0c 446q 7f 0s 0p], Android Instant Apps 1.6 [0c 545q 0f 0s 0p], Nest Secure 1.5 [5366c 0q 0f 0s 0p], Firebase Dynamic Links 1.4 [0c 1348q 0f 0s 0p], Project Ara 1.4 [28427c 0q 0f 0s 0p], Google Website Optimizer 1.4 [0c 64q 0f 0s 0p], Android Things 1.4 [178c 605q 0f 0s 0p], Google App Maker 1.4 [0c 1132q 0f 0s 0p], Google Translator Toolkit 1.3 [0c 98q 0f 0s 0p], Google Maps Engine 1.2 [0c 67q 0f 0s 0p], Google Maps Coordinate 1.2 [0c 6808q 0f 0s 0p], Google Search Appliance 1.2 [609c 320q 0f 0s 0p], Streams 1.0* [0c 15753q 1f 0s 0p], Google Swiffy 0.8 [0c 150q 0f 0s 0p], Pixate 0.7 [0c 82q 0f 0s 0p]

## Race condition (10)

Daydream View 1.9 [1741c 0q 0f 0s 0p], Google Goggles 1.8 [951c 25q 2f 0s 0p], Google Health 1.8 [0c 15q 3f 0s 0p], Chromebook Pixel 1.8 [2136c 0q 0f 0s 0p], Nexus Player 1.6 [580c 16q 0f 0s 0p], Google Notebook 1.5 [0c 12q 0f 0s 0p], Google Friend Connect 1.4 [206c 17q 0f 0s 0p], Google Surveys 1.3 [157c 28q 0f 0s 0p], Google Base 1.2 [0c 14q 0f 0s 0p], Swift for TensorFlow 0.8 [0c 15q 0f 0s 0p]

## Heisenbug (214)

YouTube Gaming 2.0 [0c 0q 0f 0s 0p], Google Code Competitions 1.9 [0c 0q 0f 0s 0p], Sparrow 1.9 [0c 0q 0f 0s 0p], MyTracks 1.9 [0c 0q 0f 0s 0p], Measure 1.9 [0c 0q 0f 0s 0p], Dropcam 1.9 [0c 0q 0f 0s 0p], Google Answers 1.8 [390c 0q 0f 0s 0p], Google Site Search 1.8 [0c 0q 0f 0s 0p], Areo 1.8 [0c 0q 0f 0s 0p], YouTube Originals 1.8 [0c 0q 0f 0s 0p], Google Blog Search 1.8 [0c 0q 0f 0s 0p], Word Lens 1.7 [0c 0q 0f 0s 0p], Google Map Maker 1.7 [0c 0q 0f 0s 0p], Google Trips 1.7 [0c 0q 0f 0s 0p], Google Clips 1.7 [183c 0q 0f 0s 0p], Google Play Newsstand 1.7 [0c 2q 0f 0s 0p], Keen 1.6 [0c 0q 0f 0s 0p], Google Insights for Search 1.6 [0c 0q 0f 0s 0p], Google Now Launcher 1.6 [0c 0q 0f 0s 0p], Fiber TV 1.6 [0c 0q 0f 0s 0p], Google Toolbar for Firefox 1.6 [0c 0q 0f 0s 0p], Google Pack 1.6 [0c 0q 0f 0s 0p], Google Correlate 1.6 [0c 0q 0f 0s 0p], Google Browser Sync 1.6 [0c 0q 0f 0s 0p], Google Play Edition 1.6 [0c 0q 0f 0s 0p], Google Directory 1.6 [0c 0q 0f 0s 0p], Google Notifier 1.6 [0c 5q 0f 0s 0p], Google Moderator 1.6 [0c 4q 0f 0s 0p], Reply 1.6 [0c 0q 2f 0s 0p], Tilt Brush 1.5 [441c 0q 0f 0s 0p], Songza 1.5 [0c 0q 0f 0s 0p], Quickoffice 1.5 [0c 8q 0f 0s 0p], Hire by Google 1.5 [0c 0q 0f 0s 0p], Knol 1.5 [0c 0q 0f 0s 0p], Google Kick Start 1.5 [0c 0q 0f 0s 0p], Google Spaces 1.5 [553c 0q 0f 0s 0p], Tango 1.5 [388c 0q 4f 0s 0p], Postini 1.5 [0c 0q 0f 0s 0p], Bump 1.4 [0c 0q 1f 0s 0p], Google Hotpot 1.4 [0c 0q 1f 2s 0p], YouTube Go 1.4 [0c 0q 0f 0s 0p], Google Listen 1.4 [0c 0q 3f 0s 0p], Chromecast Audio 1.4 [0c 0q 0f 0s 0p], Google Express 1.4 [0c 0q 0f 0s 0p], Google OnHub 1.4 [303c 0q 0f 0s 0p], Aardvark 1.4 [0c 0q 0f 0s 0p], Build with Chrome 1.4 [0c 0q 0f 0s 0p], Message Center 1.4 [0c 0q 0f 0s 0p], Datally 1.3 [0c 0q 0f 0s 0p], Dodgeball 1.3 [547c 0q 0f 0s 0p], Google Catalogs 1.3 [0c 0q 0f 0s 0p], Google Send to Phone 1.3 [0c 0q 0f 0s 0p], Meebo 1.3 [0c 6q 0f 0s 0p], Google Cloud IoT Core 1.3 [0c 0q 0f 0s 0p], Dragonfly 1.3 [0c 0q 1f 0s 0p], Google Wallet Card 1.3 [0c 0q 0f 0s 0p], VPN by Google One 1.3 [0c 0q 0f 0s 0p], Google Related 1.3 [0c 0q 0f 0s 0p], Data Saver Extension for Chrome 1.3 [0c 0q 0f 0s 0p], Google Go Links 1.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
