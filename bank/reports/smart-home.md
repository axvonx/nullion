# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: smart home, home automation.

## smart-home

208 candidates; 171 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Home Assistant | 0 | 26 | 38 | 0.80 | npe | counts | npe | — |
| Homee ⚠ counts said npe | 0 | 5905 | 1041 | 0.80 | race | judge (override) | race | — |
| Zigbee | 0 | 55 | 17 | 0.80 | npe | counts | npe | — |
| Matter | 0 | 20 | 11 | 0.71 | npe | counts | npe | — |
| Amazon Alexa | 0 | 3 | 16 | 0.56 | npe | counts | off-by-one | — |
| IFTTT | 0 | 6 | 5 | 0.48 | npe | judge | npe | — |
| Ring | 0 | 5 | 5 | 0.47 | off-by-one | judge | off-by-one | — |
| KNX | 0 | 11 | 2 | 0.45 | leak | counts | race | — |
| openHAB | 0 | 4 | 4 | 0.42 | leak | judge | leak | — |
| Thread | 0 | 2 | 6 | 0.40 | leak | judge | leak | — |
| Google Home ⚠ counts said leak | 0 | 0 | 17 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Z-Wave | 0 | 3 | 3 | 0.36 | npe | judge | npe | — |
| Logitech Harmony | 0 | 4 | 2 | 0.35 | leak | judge | leak | — |
| Iris | 0 | 4 | 2 | 0.35 | race | judge | race | — |
| SmartThings | 0 | 0 | 7 | 0.29 | npe | judge | npe | — |
| Home Connect | 0 | 1 | 3 | 0.28 | race | judge | race | — |
| Blink | 0 | 3 | 1 | 0.26 | npe | judge | npe | — |
| Mi Home | 0 | 1 | 2 | 0.24 | leak | judge | leak | — |
| Invoke | 0 | 0 | 3 | 0.19 | heisenbug | judge | heisenbug | — |
| Philips Hue | 0 | 1 | 1 | 0.18 | off-by-one | judge | off-by-one | — |
| ESPHome | 0 | 1 | 1 | 0.18 | race | judge | race | — |
| Wemo | 0 | 1 | 1 | 0.18 | leak | judge | leak | — |
| Apple HomeKit | 0 | 0 | 2 | 0.15 | off-by-one | judge | off-by-one | — |
| Insteon | 0 | 2 | 0 | 0.13 | race | judge | race | — |
| OpenWebNet | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Control4 | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| Bond | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| EnOcean | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| Digitalstrom | 0 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Crestron | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| Bluetooth Mesh | 0 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Lutron | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| Shelly | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| X10 | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| Securifi Almond | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Eve Systems | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Homey | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| HomeView | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Ecobee ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LIFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nanoleaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Abode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| August ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bosch Smart Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Broadlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Canary ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cync ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| deCONZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Devolo Home Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DoorBird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fibaro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Homematic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HomeWizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honeywell Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hunter Douglas PowerView ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Konnected ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| myQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MySensors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| myStrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nature Remo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netatmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nexia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Niko Home Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nobø Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nuki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenGarage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynalite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eufy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| igloohome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LCN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Livisi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loqed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crownstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heatmiser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genius Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Devices ISY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiteJet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lightwave RF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LimitlessLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elk M1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iNELS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IHC Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Garadget ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hydrawise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TP-Link Kasa ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Brunt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IKEA Tradfri ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wyze ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tasmota ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tuya ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roomba ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tado ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WLED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Govee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sonoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yeelight ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aqara ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HomeSeer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zigbee2MQTT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Loxone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Somfy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meross ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sensibo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plugwise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zipato ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Velux Active ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C-Bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ajax Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Valetudo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mycroft ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neato ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ecovacs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roborock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| free@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Homie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Souliss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Velbus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adorne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ninja Blocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quirky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nikobus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Homebridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hubitat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lagotek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Domoticz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schlage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Twinkly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SwitchBot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arlo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SimpliSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vivint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Alarm.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skybell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HomeRF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AllJoyn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rhasspy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESP Easy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vera ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qivicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rachio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Myfox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LonWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xPL Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| One-Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxMCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Butler in a Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HomeOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Home Systems Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAP Home Automation protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EEBUS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenTherm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Very Simple Control Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Galaxy Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tmall Genie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DingDong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BTHome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LG ThinQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leviton Decora Smart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EZVIZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moen Flo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Freedompro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intesis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legrand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MELCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuHeat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BleBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chacon DIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comelit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Egardia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sengled ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Innr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tedee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Danalock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kwikset ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yale ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Drayton Wiser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warmup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sinope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Venstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sensi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenSprinkler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gardena Smart System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orbit B-hyve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yandex Alice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tellstick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pilight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Verisure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rademacher HomePilot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elro Connects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orvibo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aladdin Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Awair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deako ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muzzley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlertMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Revolv | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Staples Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iSocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Sidewalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HomeLink Wireless Control System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Google Home (counts said leak, now off-by-one), Homee (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:12 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/smart-home.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: Aqara (of Mi Home, kept by Aqara)
- Bit Flip / Works on my machine are PRELIMINARY (Revolv; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/smart-home.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 317, pass B kept 342 of 4612 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 20/22 well-known probe answers playable (91%, bar 80% for claude-sonnet-5-5); all depths 71/78 (91%); 1 Inbox-only, 6 added to the Inbox; misses: Amazon Sidewalk, Savant, Jeedom, ioBroker, FHEM, Mozilla WebThings, Weave (design/recall/smart-home-probe.md) |
| link coverage | WARN | 52/200 answers have an article (52 found now) (26%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 200 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 43 | 43 |
| Race condition | 75 | 75 |
| Heisenbug | 65 | 65 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/smart-home.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Revolv**: cautionary: Google's Nest deliberately shut down Revolv's servers in May 2016, bricking every hub buyers had paid for, about 18 months after acquiring the company.
- **Works on my machine: none**: No candidate passes all three tests: the in-joke picks like X10, Insteon, KNX, Tasmota, ESPHome, Thread and EnOcean are either sincere answers for a tech-literate player or textbook protocols, with no in-joke reputation of their own.

Contenders:

- Bit Flip: Insteon: cautionary: In April 2022 Insteon abruptly shut down its servers without warning, and a group of its own users then bought the assets and revived the service.
- Bit Flip: Butler in a Box: first: Mastervoice's Butler in a Box was a 1980s voice-recognition home controller that let owners operate lights and appliances by spoken command, decades before Alexa.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## smart-home
_Name a smart home device or platform_

Works on my machine:
- [ ] Insteon
- [ ] KNX
- [ ] EnOcean
- [ ] ESPHome
- [ ] X10
- [ ] Tasmota
- [ ] Thread
- [ ] other: 

Bit Flip:
- [ ] Crownstone
- [ ] LiteJet
- [ ] Brunt
- [ ] LimitlessLED
- [ ] Ninja Blocks
- [ ] Souliss
- [ ] Digitalstrom
- [ ] Quirky
- [ ] Lagotek
- [ ] European Home Systems Protocol
- [ ] HomeOS
- [ ] HomeRF
- [ ] Universal Powerline Bus
- [ ] Qivicon
- [ ] Twine
- [ ] Butler in a Box
- [ ] Twine (device)
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 2 |
| filter | done | 102 |
| compare | done | 0 |
| escalate | done | 72 |
| merge | done | 32 |
| aliases | done | 34 |
| recall | done | 105 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): BTHome, Freedompro, Awair, Muzzley, iSocket, HomeLink Wireless Control System, Savant, Jeedom, ioBroker, FHEM, Mozilla WebThings.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/smart-home.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:25 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (60): Legrand, HomeView, Amazon Sidewalk, Weave, AMX, Amazon Dash Button, Brilliant, CEBus, Calaos, Clear Connect, Clova, DECT ULE, ELAN, ESPurna, ECHONET Lite, Furbo, Geeni, GiGA Genie, Gladys Assistant, HAL2000, Haier U+, Heyu, HomeGenie, HomeLogic, Huawei HiLink, IBM Home Director, JDS Stargate, Jibo, Josh.ai, Kakao Mini, Level Lock, LiteTouch, Lockitron, Lockly, Marusia, Midea MSmartHome, MisterHouse, NEEO, NUGU, Nabaztag, Naver Clova, Neon AI, OpenBeken, OpenMQTTGateway, OpenRemote, OpenVoiceOS, Osram Lightify, Panasonic AiSEG, Petcube, Pimatic, RTI, SEPIA, Snips, Somfy RTS, URC, Ultraloq, Vantage, Xiao AI, Xiaodu, io-homecontrol.
- Folded into an existing answer as an alias (4): ActiveHome -> X10, Nest Secure -> Google Home, SK Telecom NUGU -> NUGU, URC Total Control -> URC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/smart-home.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
