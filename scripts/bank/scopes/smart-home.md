# Scope: Name a smart home device or platform
id: smart-home · by: claude (draft: the owner may veto any line)

A smart home device line, platform or protocol: a named, network-controllable product, ecosystem, voice assistant, firmware or home-automation standard used to monitor or control a home, current or historical. The answer must be a brand, product line, platform or standard, never a generic category. Product-line and model names count as aliases of their parent brand or platform, not as separate answers. General-purpose computers, microcontrollers, phones and non-home IoT are not smart home answers unless the product is sold or written for home automation.

## Sub-kinds
- branded devices and device lines: Philips Hue, Nest (thermostat, Protect), Ring, Ecobee, Sonos, TP-Link Kasa, Wyze, LIFX, August lock, Roomba (network-controlled)
- voice assistants and smart speakers: Amazon Alexa (Echo, Echo Dot), Google Assistant/Google Home, Apple Siri with HomePod, Samsung Bixby
- platforms and ecosystems: Apple HomeKit, Google Home, Amazon Alexa, SmartThings, IFTTT, Tuya, Control4, Crestron
- open-source and DIY home automation software: Home Assistant, openHAB, Domoticz, Homebridge, ESPHome, Tasmota
- protocols and standards: Zigbee, Z-Wave, Matter, Thread, X10, KNX, Insteon, Bluetooth Mesh
- hubs and bridges: Hue Bridge, Aeotec/SmartThings Hub, Hubitat, Wink Hub
- defunct and historical: Insteon, Wink, Revolv, X10, Lagotek, Staples Connect

## In
- Branded devices, platforms and ecosystems, voice assistants and home-automation protocols (Zigbee, Z-Wave, Matter, Thread, X10).
- Defunct products and standards (Insteon, Wink, Revolv).
- Product-line and model names (Echo Dot, Nest Thermostat, Ring Doorbell) as aliases of their parent brand or platform.
- Alexa and Amazon Alexa merge as aliases; Google Home and Google Nest merge as aliases.
- Firmware and software written for smart home use (ESPHome, Tasmota, Home Assistant, openHAB).
- Home-automation products from any maker, including professional and commercial-install systems (Control4, Crestron).

## Out
- Generic unbranded categories: smart thermostat, smart bulb, robot vacuum, smart lock. The answer must be a named product, platform or standard.
- General-purpose computers and microcontrollers: Raspberry Pi, Arduino, ESP32. Their smart-home firmware (ESPHome, Tasmota) is In; the boards are not.
- Non-home IoT: wearables, smart TVs, phones and tablets, unless sold as a home-automation product.
- Appliances with no network control.
- Individual API calls, cloud endpoints, app screens and config names (a single Alexa skill, a Hue API call).
- Generic networking standards not specific to home automation (Wi-Fi, plain Bluetooth, Ethernet).
- Pure one-off instances: someone's own home setup or a single installed unit.

## Examples
- off-by-one: Amazon Alexa, Philips Hue, Google Nest, Apple HomeKit, Ring
- npe: Zigbee, Z-Wave, Home Assistant, SmartThings, Ecobee, Matter
- leak: Thread, X10, openHAB, Tasmota, Wyze, Homebridge
- race: Insteon, Wink, Hubitat, ESPHome, Control4, Domoticz
- heisenbug: Revolv, KNX, Lagotek, Staples Connect, Bluetooth Mesh
