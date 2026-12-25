# Scoring: smart-home (Name a smart home device or platform)

269 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (1%) | 4 | 0 |
| npe | 32 (12%) | 34 | 0 |
| leak | 9 (3%) | 21 | 0 |
| race | 7 (3%) | 42 | 0 |
| heisenbug | 217 (81%) | 168 | 0 |

Same tier as today: 218/269 (81%).

## Off-by-one (4)

Amazon Alexa 6.0 [13570c 106q 3f 0s 0p], Google Home 5.5 [687c 770q 8f 3631s 0p], Roomba 5.0* [0c 0q 0f 0s 0p], Ring 4.7 [0c 0q 3f 0s 0p]

## Null pointer exception (32)

Philips Hue 4.0 [1171c 210q 0f 0s 0p], Apple HomeKit 3.7 [3659c 426q 0f 0s 0p], IFTTT 3.7 [1373c 216q 0f 0s 0p], Home Assistant 3.5 [6911c 167q 6f 92762s 0p], SmartThings 3.4 [886c 40q 0f 0s 0p], Wyze 3.2 [1165c 0q 0f 0s 0p], Sonos 3.0 [0c 269q 1f 0s 0p], Ecobee 2.9 [0c 8q 0f 0s 0p], Matter 2.7 [8001c 0q 0f 0s 0p], Blink 2.7 [0c 0q 0f 0s 0p], Arlo 2.5 [0c 0q 0f 0s 0p], Zigbee 2.5 [9333c 294q 0f 0s 0p], TP-Link Kasa 2.5 [0c 34q 0f 0s 0p], SimpliSafe 2.4 [0c 0q 0f 0s 0p], August 2.4 [0c 0q 0f 0s 0p], Samsung Bixby 2.3 [4459c 382q 0f 0s 0p], Wemo 2.2 [297c 0q 0f 0s 0p], LIFX 2.2 [0c 22q 0f 0s 0p], Homebridge 2.2 [0c 4q 2f 25578s 0p], Z-Wave 2.2 [2400c 35q 0f 0s 0p], Tuya 2.2 [1294c 35q 0f 0s 0p], Mi Home 2.2 [0c 310q 0f 0s 0p], Yale 2.2 [0c 0q 2f 0s 0p], Canary 2.1 [0c 0q 1f 0s 0p], Logitech Harmony 2.1 [744c 0q 4f 0s 0p], Nanoleaf 2.1 [0c 0q 2f 0s 0p], Lutron 2.1 [0c 0q 0f 0s 0p], Schlage 2.1 [0c 0q 0f 0s 0p], Thread 2.1 [6400c 125q 0f 0s 0p], Yeelight 2.1 [0c 0q 0f 0s 0p], Eufy 2.1 [0c 0q 0f 0s 0p], Sonoff 2.0 [0c 0q 0f 0s 0p]

## Memory leak (9)

openHAB 2.0 [303c 96q 9f 1170s 0p], ESPHome 1.9 [0c 14q 4f 12247s 0p], Honeywell Home 1.9 [0c 72q 0f 0s 0p], Neato 1.5 [0c 58q 0f 0s 0p], Ajax Systems 1.3 [0c 222062q 0f 0s 0p], Hunter Douglas PowerView 1.2 [0c 103q 1f 0s 0p], HomeView 0.6 [6781c 0q 0f 0s 0p], AllJoyn 0.6 [254c 184q 0f 0s 0p], Warmup 0.4 [0c 73q 1f 0s 0p]

## Race condition (7)

Tasmota 1.7 [0c 16q 0f 0s 0p], Domoticz 1.7 [0c 23q 11f 3855s 0p], Vivint 1.6 [2420c 0q 0f 0s 0p], Bluetooth Mesh 1.5 [1195c 24q 0f 0s 0p], Yandex Alice 1.4 [2903c 0q 0f 0s 0p], Twine 1.2 [0c 0q 23f 0s 0p], KNX 0.9 [1654c 0q 0f 0s 0p]

## Heisenbug (217)

Roborock 2.0 [0c 0q 0f 0s 0p], IKEA Tradfri 2.0 [0c 0q 0f 0s 0p], Zigbee2MQTT 2.0 [0c 0q 5f 0s 0p], Amazon Sidewalk 1.9 [1405c 0q 0f 0s 0p], Alarm.com 1.8 [0c 0q 0f 0s 0p], Aqara 1.8 [92c 0q 1f 0s 0p], Broadlink 1.8 [0c 0q 0f 0s 0p], Shelly 1.8 [0c 0q 1f 0s 0p], Hubitat 1.8 [0c 0q 0f 0s 0p], Amazon Dash Button 1.8 [0c 0q 0f 0s 0p], Ecovacs 1.8 [0c 0q 0f 0s 0p], Xiao AI 1.7 [0c 0q 0f 0s 0p], SwitchBot 1.7 [0c 0q 0f 0s 0p], Kwikset 1.7 [0c 0q 0f 0s 0p], Tado 1.7 [402c 0q 0f 0s 0p], Rachio 1.6 [0c 0q 0f 0s 0p], Tmall Genie 1.6 [0c 0q 0f 0s 0p], Lockitron 1.6 [0c 0q 0f 0s 0p], LG ThinQ 1.6 [0c 0q 0f 0s 0p], Nuki 1.6 [0c 0q 0f 0s 0p], Skybell 1.6 [0c 0q 0f 0s 0p], myQ 1.6 [0c 0q 0f 0s 0p], Control4 1.5 [434c 0q 0f 0s 0p], Weave 1.5 [80c 0q 0f 0s 0p], Govee 1.5 [0c 0q 0f 0s 0p], Huawei HiLink 1.5 [0c 0q 0f 0s 0p], Hive 1.5 [0c 0q 5f 0s 0p], WLED 1.5 [0c 0q 0f 0s 0p], deCONZ 1.5 [0c 0q 2f 0s 0p], Crestron 1.5 [0c 0q 0f 0s 0p], DingDong 1.5 [0c 0q 0f 0s 0p], FHEM 1.5 [0c 0q 2f 0s 0p], Petcube 1.4 [0c 0q 0f 0s 0p], Abode 1.4 [0c 0q 0f 0s 0p], MySensors 1.4 [0c 0q 0f 0s 0p], Sensi 1.4 [0c 0q 0f 0s 0p], ioBroker 1.4 [0c 0q 0f 0s 0p], Flic 1.4 [0c 0q 1f 0s 0p], Netatmo 1.4 [0c 0q 0f 0s 0p], Lightwave RF 1.4 [0c 0q 0f 0s 0p], Mycroft 1.4 [869c 0q 1f 0s 0p], Wink 1.4 [215c 0q 3f 0s 0p], Vera 1.3 [51c 0q 0f 0s 0p], Osram Lightify 1.3 [0c 0q 0f 0s 0p], Sengled 1.3 [0c 0q 0f 0s 0p], Iris 1.3 [0c 0q 0f 0s 0p], OpenMQTTGateway 1.3 [0c 0q 0f 0s 0p], Deako 1.3 [0c 0q 0f 0s 0p], Eve Systems 1.3 [0c 0q 0f 0s 0p], Leviton Decora Smart 1.3 [0c 0q 0f 0s 0p], Homey 1.3 [353c 0q 0f 0s 0p], Homematic 1.3 [0c 0q 0f 0s 0p], LimitlessLED 1.3 [0c 0q 0f 0s 0p], Fibaro 1.3 [0c 0q 0f 0s 0p], X10 1.2 [1064c 0q 0f 0s 0p], DoorBird 1.2 [0c 0q 0f 0s 0p], Loxone 1.2 [0c 0q 0f 0s 0p], EZVIZ 1.2 [0c 0q 0f 0s 0p], Universal Devices ISY 1.2 [0c 0q 0f 0s 0p], pilight 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
