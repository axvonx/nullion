# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: game controller, gamepad, joystick, console, video game.

## console-accessory

20 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| WingMan Warrior | 1 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Genius Flight 2000 | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Gravis Stinger | 3 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Creative Blaster GamePad Cobra | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| InterAct HammerHead | 1 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| RedOctane X-Plorer Controller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreamcast light gun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThrustMaster DirectConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subor Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joybooster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gran Turismo official steering wheel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motion controller ⚠ no evidence | 0 | 8 | 2 | 0.00 | npe | judge | npe | — |
| PlayStation controller ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Doctor V64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Direct-drive sim racing wheel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toys-to-life ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Panther XL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spaceball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oculus Rift S ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VFX1 Headgear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3rd space vest, acclaim remote controller, action replay, amiibo, arcade controller, arkanoid controller, atari cx40 joystick, atari cx85, atari driving controller, atari mindlink, atari xg-1 light gun, aura interactor, backbone one, bandai hyper shot, batter up, battle box, cobalt flux pad, code breaker, controller pak, cyberith virtualizer, cybershoes, dance pad, datach, dexdrive, dual analog controller, dualshock, famicom 3d system, family basic keyboard, game boy advance wireless adapter, game boy camera, game boy player, game boy printer, game genie, game link cable, gamecube controller, gamecube–game boy advance link cable, gamepad, gameshark, gametrak, glucoboy, gravis grip, gravis pc gamepad, guitar controller, guncon, htc vive, icade, icontrolpad, intellivoice, jogcon, joy-con, joyboard, joystick, kinect, konami hyper shot, konami justifier, laserscope, light gun, light pen, light phaser, logitech driving force gt, logitech g25, logitech g27, logitech g29, memory card, menacer, microsoft sidewinder, miracle piano teaching system, mobile adapter gb, multitap, n-control avenger, namco arcade stick, negcon, nerf n-strike, nes advantage, nes four score, nintendo 64 controller, nintendo e-reader, nintendo labo, nintendo switch pro controller, nostromo, nyko frontman, nyko wand, oculus rift, oculus touch, pachinko controller, paddle, party tap, peacekeeper revolver, play-yan, playstation analog joystick, playstation eye, playstation mouse, playstation move, playstation vr, playstation vr2, poké ball plus, power glove, power pad, powerplay cruiser, r.o.b., raildriver, razer hydra, rumble pak, saitek x52, sharkwire online, sim racing wheel, sinden light gun, sirius joyport, sixaxis, skylanders portal of power, smash box controller, spaceorb 360, stack light rifle, starpath supercharger, steam controller, super game boy, super nes mouse, super scope, tac-2, trackball, trackir, transfer pak, turbo file, twin tap, u-force, valve index, virtuix omni, vmu, wavebird wireless controller, wii balance board, wii motionplus, wii remote, wii u gamepad, wii u pro controller, wizdish rovr, wonderbook, x-arcade, xbox adaptive controller, xbox controller, xploder, zapper


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Twin Tap (No source evidence and I can't confirm a game peripheral by this name; unsure it exists.).

## Pipeline report

Generated 2026-12-06 19:13 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/console-accessory.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/console-accessory.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 21, pass B kept 21 of 803 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | PASS | head 21/26 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 56/80 (70%); 0 Inbox-only, 24 added to the Inbox; misses: Saturn 3D Control Pad, Atari Jaguar ProController, CD-i Gamepad, Intellivision controller, PlayStation Aim Controller, Sega Activator, Ring-Con, Wii Vitality Sensor, Rock Band drum kit, Taiko drum controller, Donkey Konga bongos, Thrustmaster HOTAS Warthog ... (design/recall/console-accessory-probe.md) |
| link coverage | PASS | 68/146 answers have an article (68 found now) (47%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 146 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 9 | 9 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 27 | 27 |
| Memory leak | 27 | 27 |
| Race condition | 39 | 39 |
| Heisenbug | 43 | 43 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 45.

Source gaps (report only, adopting a source is the owner's call): 24 listed answers the bank lacks; 22 proposed sources exist (design/source-audit/console-accessory.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## console-accessory
_Name a video game controller or accessory_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 13 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 1 |
| aliases | done | 35 |
| recall | done | 149 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Satellaview (Satellaview was a satellite modem add-on for the Super Famicom delivering games and broadcasts, effectively a service/system add-on rather than an input or output controller. Listed in the accessories category, but it is closer to the add-on-as-system exclusion. Reject.))

- Accepted into their suggested tiers as (auto), no source names them (36): RedOctane X-Plorer Controller, Dreamcast light gun, WingMan Warrior, ThrustMaster DirectConnect, Genius Flight 2000, Subor Keyboard, Joybooster, Panther XL, Gravis Stinger, Spaceball, Creative Blaster GamePad Cobra, InterAct HammerHead, Saturn 3D Control Pad, Atari Jaguar ProController, CD-i Gamepad, Intellivision controller, PlayStation Aim Controller, Sega Activator, Ring-Con, Wii Vitality Sensor, Rock Band drum kit, Taiko drum controller, Donkey Konga bongos, Thrustmaster HOTAS Warthog, Samba de Amigo maracas, Dreamcast Fishing Controller, Expansion Pak, Xbox Memory Unit, Dreamcast Jump Pack, Action Replay DS, Wii Speak, Nintendo Headset, Nintendo 64 Voice Recognition Unit, Dreamcast Microphone, LEGO Dimensions Toy Pad, Pokéwalker.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/console-accessory.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).
