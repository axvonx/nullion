# Scope: Name a single-board computer
id: single-board-computer · by: claude (draft: the owner may veto any line)

A named single-board computer or development board line: a complete computer (processor, memory, I/O) built on one circuit board, sold or documented as a product family or specific model. Product lines and individual named models both count (Raspberry Pi, Raspberry Pi 4, BeagleBone Black). Boards from any era count, from 1970s hobbyist trainers to current ARM, RISC-V and x86 boards, and Arduino boards are included.

## Sub-kinds
- Raspberry Pi family: Raspberry Pi, Raspberry Pi Zero, Raspberry Pi 4, Raspberry Pi 5, Raspberry Pi Pico (as a named board line).
- Maker and hobbyist ARM boards: BeagleBone, BeagleBone Black, BeagleBoard, Orange Pi, Banana Pi, ODROID, Rock Pi, Pine64, Libre Computer boards.
- Arduino boards: Arduino Uno, Arduino Mega, Arduino Nano, Arduino Due, Arduino Leonardo.
- AI and GPU modules: Jetson Nano, Jetson TX2, Jetson Orin, Google Coral Dev Board.
- x86 and industrial single-board computers: UP Board, LattePanda, PC/104 boards, Intel Galileo, Intel Edison.
- RISC-V and FPGA-based boards: HiFive1, VisionFive, Milk-V, BeagleV, PYNQ-Z1.
- Historical trainer and hobbyist boards: KIM-1, SYM-1, AIM 65, Altair 8800 (as a board system), Dyna-micro, Acorn System 1.
- Other microcontroller development boards: ESP32-DevKitC, micro:bit, Teensy, STM32 Nucleo, Particle boards (only as named boards, not their chips).

## Main sources
- Embedded Linux: covers Linux-capable maker boards (253 names new to the bank)
- Single-board computers: general board category including AI modules (190 names new to the bank)
- Early microcomputers: covers 1970s trainer and hobbyist boards (69 names new to the bank)
- Educational hardware: covers teaching microcontroller boards like micro:bit (47 names new to the bank)
- Arduino: enumerates Arduino boards and products (9 names new to the bank)

## In
- Product lines and specific named models of a board (Raspberry Pi and Raspberry Pi 3B+ both count).
- Development boards that are complete boards with a processor, memory and I/O, including microcontroller boards such as Arduino, micro:bit and Teensy.
- Historical single-board computers and trainers documented in manuals, papers or retrocomputing sources.
- Boards named by their maker's brand or by their community name when that is how people say it (Pi, BBB).
- Compute modules and SoM-style boards when sold as named boards (Raspberry Pi Compute Module, Jetson Nano module).

## Out
- Bare microcontroller or SoC chips (ATmega328P, ESP32, STM32F4, BCM2711, RP2040): the board is the Arduino Uno or Raspberry Pi Pico, not the chip.
- Full desktop or server motherboards (ATX, Mini-ITX boards, ASUS ROG Strix).
- Shields, HATs, capes and add-on boards (Arduino Ethernet Shield, Sense HAT).
- Complete consumer computers that happen to be one board inside (iMac, Chromebook, laptops, phones, game consoles).
- Individual units or serial numbers of a board, and per-revision hardware IDs without a model name.
- Operating systems, firmware and software for boards (Raspberry Pi OS, Armbian, Arduino IDE).
- Processor architectures and instruction sets (ARM Cortex-A72, RISC-V).
- FPGA chips and generic FPGA families (Xilinx Zynq, Cyclone V) when not named as a board.

## Examples
- off-by-one: Raspberry Pi, Arduino Uno, BeagleBone, Arduino, Orange Pi
- npe: Raspberry Pi 4, Jetson Nano, ODROID, Banana Pi, BeagleBone Black
- leak: Raspberry Pi Zero, Arduino Mega, Intel Galileo, KIM-1, Pine64
- race: LattePanda, HiFive1, Teensy, micro:bit, Google Coral Dev Board
- heisenbug: SYM-1, AIM 65, Acorn System 1, PYNQ-Z1, Dyna-micro
