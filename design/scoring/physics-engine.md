# Scoring: physics-engine (Name a physics engine)

61 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (11%) | 7 | 0 |
| leak | 6 (10%) | 6 | 0 |
| race | 6 (10%) | 5 | 0 |
| heisenbug | 40 (66%) | 41 | 0 |

Same tier as today: 60/61 (98%).

## Off-by-one (2)

PhysX 3.9 [2315c 131q 3f 0s 60p], Box2D 3.7 [877c 3280q 32f 10521s 57p]

## Null pointer exception (7)

Havok 3.7 [0c 17q 0f 0s 52p], Unity Physics 2.9 [0c 0q 0f 0s 0p], Bullet 2.7 [1358c 342q 39f 14918s 7p], Matter.js 2.4 [0c 311q 0f 0s 7p], Obi 2.3 [0c 0q 0f 0s 0p], Godot Physics 2.0 [0c 0q 0f 0s 1p], MuJoCo 1.9 [0c 66q 10f 18567s 82p]

## Memory leak (6)

Ammo.js 1.8 [0c 64q 0f 0s 2p], Cannon.js 1.8 [0c 163q 0f 0s 4p], PhysicsJS 1.4 [0c 47q 0f 0s 0p], Jolt Physics 1.4 [0c 0q 6f 12533s 0p], LiquidFun 1.2 [0c 30q 2f 0s 1p], Box3D 1.0* [0c 0q 4f 6824s 34p]

## Race condition (6)

Chipmunk 1.9 [127c 0q 18f 2416s 1p], NVIDIA Flex 1.9 [0c 10q 0f 0s 0p], JBullet 1.2 [0c 26q 0f 0s 1p], Euphoria 1.0 [3524c 0q 0f 0s 0p], Brax 0.7 [0c 0q 0f 0s 22p], Simbody 0.7 [0c 0q 8f 2574s 0p]

## Heisenbug (40)

Open Dynamics Engine 1.9 [428c 0q 0f 0s 0p], p2.js 1.9 [0c 0q 0f 0s 0p], Box2D Lite 1.9 [0c 0q 0f 0s 0p], NovodeX 1.8 [0c 0q 0f 0s 0p], DART 1.8 [0c 0q 0f 0s 0p], Rapier 1.8 [0c 0q 0f 0s 0p], SPlisHSPlasH 1.7 [0c 0q 0f 0s 0p], Chaos 1.6 [0c 0q 0f 0s 0p], RealFlow 1.6 [0c 0q 0f 0s 0p], Havok Cloth 1.5 [0c 0q 0f 0s 0p], Dojo 1.5 [0c 0q 6f 0s 0p], Genesis 1.4 [0c 0q 4f 0s 0p], Nape 1.2 [0c 0q 0f 0s 0p], Karma 1.2 [0c 0q 5f 0s 0p], Simulation Open Framework Architecture 1.2 [0c 0q 0f 0s 0p], Farseer Physics 1.2 [0c 0q 0f 0s 0p], Newton Game Dynamics 1.1 [197c 0q 0f 0s 0p], OimoPhysics 1.1 [0c 0q 0f 0s 1p], AGX Dynamics 1.1 [69c 0q 0f 0s 0p], Planck.js 1.1 [0c 0q 2f 0s 0p], Vortex 1.0 [117c 0q 5f 0s 0p], Project Chrono 1.0 [278c 0q 1f 0s 2p], BEPUphysics 1.0 [0c 0q 0f 0s 3p], Jitter Physics 1.0 [0c 0q 0f 0s 0p], ode4j 1.0 [0c 0q 0f 0s 0p], JigLib 0.9 [0c 0q 0f 0s 0p], ReactPhysics3D 0.9 [0c 0q 4f 0s 0p], Endorphin 0.8 [553c 0q 0f 0s 0p], Phyz 0.8 [31c 0q 0f 0s 0p], Mantaflow 0.8 [0c 0q 0f 0s 0p], Physac 0.8 [0c 0q 2f 614s 0p], dyn4j 0.7 [0c 0q 0f 0s 0p], RaiSim 0.7 [0c 0q 0f 0s 0p], Chaos Cloth 0.7 [0c 0q 0f 0s 0p], Meqon 0.7 [30c 0q 0f 0s 0p], PhysBAM 0.7 [0c 0q 0f 0s 0p], OE-Cake! 0.6 [0c 0q 0f 0s 0p], MBDyn 0.4 [0c 0q 4f 0s 0p], Tiny Differentiable Simulator 0.4 [0c 0q 0f 0s 0p], Tokamak 0.3 [0c 0q 0f 0s 0p]

## Recency: lifted one tier by a rise in the last two years

- MuJoCo: Memory leak -> Null pointer exception — hn "mujoco": 29 in the two years to 2024-12, 101 since (64 of them in the last 12 months), by 20 people before and 82 since in 74 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
