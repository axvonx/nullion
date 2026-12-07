# Scoring: semiconductor-company (Name a semiconductor company still in business)

129 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (3%) | 4 | 0 |
| npe | 14 (11%) | 6 | 0 |
| leak | 11 (9%) | 16 | 0 |
| race | 23 (18%) | 45 | 0 |
| heisenbug | 77 (60%) | 58 | 0 |

Same tier as today: 87/129 (67%).

## Off-by-one (4)

Intel 6.2 [36073c 4385q 0f 0s 0p], NVIDIA 5.4 [143400c 5306q 28f 0s 0p], AMD 5.1 [44019c 0q 0f 0s 0p], Texas Instruments 5.0* [18516c 385q 0f 0s 0p]

## Null pointer exception (14)

Samsung 4.4 [29393c 146q 0f 0s 0p], Qualcomm 4.0 [26161c 147q 0f 0s 0p], TSMC 3.4 [45097c 0q 0f 0s 0p], Arm 3.4 [19620c 0q 0f 0s 0p], Broadcom 3.0 [30366c 373q 0f 0s 0p], MediaTek 2.8 [10014c 0q 0f 0s 0p], Micron 2.6 [0c 0q 0f 0s 0p], Toshiba 2.5 [12354c 16q 0f 0s 0p], Microchip 2.2 [0c 724q 0f 0s 0p], SK hynix 2.2 [0c 0q 0f 0s 0p], Realtek 2.1 [2597c 201q 0f 0s 0p], Espressif Systems 2.0 [3510c 0q 0f 0s 0p], Taiwan Semiconductor Company Limited 2.0* [506c 0q 0f 0s 0p], Xilinx 1.6 [4866c 1418q 0f 0s 0p]^

## Memory leak (11)

Marvell 1.9 [11113c 0q 0f 0s 0p], Groq 1.9 [9108c 78q 0f 0s 0p], Infineon 1.8 [0c 39q 0f 0s 0p], STMicroelectronics 1.8 [11494c 0q 0f 0s 0p], Sony 1.7 [59328c 784q 0f 0s 0p], Analog Devices 1.7 [5820c 0q 0f 0s 0p], GlobalFoundries 1.6 [11185c 0q 0f 0s 0p], Cerebras 1.3 [11731c 0q 0f 0s 0p], Kioxia 1.0 [5799c 0q 0f 0s 0p], Altera 0.9 [3607c 490q 1f 0s 0p], ChangXin Memory Technologies 0.8 [11404c 0q 0f 0s 0p]

## Race condition (23)

HiSilicon 1.6 [4772c 0q 0f 0s 0p], Silicon Labs 1.6 [1757c 0q 0f 0s 0p], Rambus 1.5 [1521c 0q 0f 0s 0p], VIA Technologies 1.4 [1769c 0q 0f 0s 0p], UMC 1.4 [2644c 0q 0f 0s 0p], Cirrus Logic 1.4 [2121c 2q 1f 0s 0p], Skyworks 1.3 [3083c 0q 0f 0s 0p], SMIC 1.2 [3796c 0q 0f 0s 0p], Ampere Computing 1.2 [1934c 0q 0f 0s 0p], Nordic Semiconductor 1.1 [1721c 0q 0f 0s 0p], Amlogic 1.1 [1698c 0q 0f 0s 0p], Rockchip 1.0 [2090c 7q 0f 0s 0p], Lattice Semiconductor 1.0 [1662c 0q 3f 0s 0p], Allwinner 1.0 [1573c 0q 0f 0s 0p], Nexperia 0.9 [2726c 0q 0f 0s 0p], Imagination Technologies 0.9 [1635c 0q 0f 0s 0p], Yangtze Memory Technologies 0.9 [2654c 0q 0f 0s 0p], Wolfspeed 0.9 [2697c 0q 0f 0s 0p], Unisoc 0.8 [2669c 0q 0f 0s 0p], Tower Semiconductor 0.8 [2013c 0q 0f 0s 0p], Graphcore 0.7 [2022c 0q 0f 0s 0p], Astera Labs 0.7 [2804c 0q 0f 0s 0p], Rapidus 0.6 [3758c 0q 0f 0s 0p]

## Heisenbug (77)

Synaptics 1.7 [0c 0q 2f 0s 0p], NXP 1.7 [0c 0q 0f 0s 0p], Renesas 1.5 [0c 0q 0f 0s 0p], ON Semiconductor 1.4 [0c 0q 0f 0s 0p], Semtech 1.2 [1385c 0q 0f 0s 0p], OmniVision 1.1 [1259c 0q 0f 0s 0p], Winbond 1.1 [786c 0q 0f 0s 0p], Hua Hong Semiconductor 1.1 [685c 0q 0f 0s 0p], ASMedia 1.1 [250c 0q 0f 0s 0p], Rohm 1.1 [1063c 0q 0f 0s 0p], Phison 1.0 [784c 0q 0f 0s 0p], SiFive 0.9 [1014c 0q 0f 0s 0p], Himax 0.9 [207c 0q 0f 0s 0p], Nanya 0.9 [0c 0q 0f 0s 0p], Qorvo 0.9 [328c 0q 0f 0s 0p], Diodes Incorporated 0.9 [720c 0q 0f 0s 0p], AMS-Osram 0.9 [1455c 0q 0f 0s 0p], Sunplus 0.9 [0c 0q 0f 0s 0p], Vishay 0.9 [0c 0q 0f 0s 0p], Holtek 0.8 [141c 0q 0f 0s 0p], Silicon Integrated Systems 0.8 [694c 0q 0f 0s 0p], Hygon 0.8 [637c 0q 0f 0s 0p], Nuvoton 0.8 [469c 7q 0f 0s 0p], Aspeed 0.8 [0c 0q 0f 0s 0p], Chelsio Communications 0.8 [96c 0q 0f 0s 0p], Macronix 0.8 [533c 0q 0f 0s 0p], ASIX 0.8 [165c 0q 0f 0s 0p], C-Media 0.8 [103c 0q 0f 0s 0p], Mikron 0.7 [0c 0q 0f 0s 0p], Lite-On Semiconductor 0.7 [0c 0q 0f 0s 0p], WIN Semiconductors 0.7 [0c 0q 0f 0s 0p], X-Fab 0.7 [916c 0q 0f 0s 0p], Powerchip 0.7 [706c 0q 0f 0s 0p], Zhaoxin 0.7 [1496c 0q 0f 0s 0p], Ingenic Semiconductor 0.7 [281c 0q 0f 0s 0p], Blaize 0.6 [0c 0q 0f 0s 0p], Semikron 0.6 [0c 0q 0f 0s 0p], Panjit 0.6 [0c 0q 0f 0s 0p], MaxLinear 0.6 [962c 0q 0f 0s 0p], Airoha 0.6 [0c 0q 0f 0s 0p], SiTime 0.6 [1000c 0q 0f 0s 0p], Telechips 0.6 [313c 0q 0f 0s 0p], Sanan Optoelectronics 0.6 [0c 0q 0f 0s 0p], Epistar 0.6 [310c 0q 0f 0s 0p], Achronix 0.5 [169c 0q 0f 0s 0p], CR Micro 0.5 [0c 0q 0f 0s 0p], GTA Semiconductor 0.5 [0c 0q 0f 0s 0p], Silterra 0.5 [0c 0q 0f 0s 0p], EM Microelectronic 0.5 [303c 0q 0f 0s 0p], Elmos Semiconductor 0.5 [246c 0q 0f 0s 0p], Silicon Box 0.5 [774c 0q 0f 0s 0p], Vanguard International Semiconductor 0.5 [650c 0q 0f 0s 0p], Socionext 0.4 [344c 0q 0f 0s 0p], Greenliant Systems 0.4 [42c 0q 0f 0s 0p], DB HiTek 0.4 [291c 0q 0f 0s 0p], Actions Technology 0.4 [161c 0q 0f 0s 0p], THine Electronics 0.4 [61c 0q 0f 0s 0p], Pragmatic Semiconductor 0.4 [0c 0q 0f 0s 0p], Biren Technology 0.4 [597c 0q 0f 0s 0p], Vimicro 0.4 [33c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
