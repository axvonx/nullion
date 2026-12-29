# Poker Face

id: dr-mmio · tag: MMIO-REGISTER(6) · kind: prop · rarity: common · status: preliminary

also: MMIO Register Rack · term: memory-mapped I/O

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A rack of small switches and lamps that answers to addresses, as memory would.

> With memory-mapped I/O a device’s registers share the address space, so writing to memory can work a machine.
[Memory-mapped I/O, Wikipedia](https://en.wikipedia.org/wiki/Memory-mapped_I/O_and_port-mapped_I/O)

## Sightings
- drivers · cast:dr-mmio

## Bugs
Reading a lamp twice may give two answers.

## Rumour
flip a switch by writing to it
