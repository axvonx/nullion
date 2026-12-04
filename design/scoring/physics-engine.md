# Scoring: physics-engine (Name a physics engine)

61 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (11%) | 6 | 0 |
| leak | 8 (13%) | 9 | 0 |
| race | 5 (8%) | 5 | 0 |
| heisenbug | 39 (64%) | 39 | 0 |

Same tier as today: 60/61 (98%).

## Off-by-one (2)

PhysX 3.9 [2315c 131q 3f 0s], Box2D 3.7 [877c 3280q 32f 10521s]

## Null pointer exception (7)

Havok 3.7 [0c 17q 0f 0s], Unity Physics 2.9 [0c 0q 0f 0s], Bullet 2.7 [1358c 342q 39f 14918s], Matter.js 2.4 [0c 311q 0f 0s], Obi 2.3 [0c 0q 0f 0s], Godot Physics 2.0 [0c 0q 0f 0s], MuJoCo 1.9 [0c 66q 10f 18567s]

## Memory leak (8)

Ammo.js 1.8 [0c 64q 0f 0s], Cannon.js 1.8 [0c 163q 0f 0s], Dojo 1.5 [0c 9225q 6f 0s], PhysicsJS 1.4 [0c 47q 0f 0s], Jolt Physics 1.4 [0c 0q 6f 12533s], LiquidFun 1.2 [0c 30q 2f 0s], Project Chrono 1.0 [278c 1018q 1f 0s], Box3D 1.0* [0c 0q 4f 6824s]

## Race condition (5)

Chipmunk 1.9 [127c 0q 18f 2416s], NVIDIA Flex 1.9 [0c 10q 0f 0s], JBullet 1.2 [0c 26q 0f 0s], Euphoria 1.0 [3524c 0q 0f 0s], Simbody 0.7 [0c 0q 8f 2574s]

## Heisenbug (39)

Open Dynamics Engine 1.9 [428c 0q 0f 0s], p2.js 1.9 [0c 0q 0f 0s], Box2D Lite 1.9 [0c 0q 0f 0s], NovodeX 1.8 [0c 0q 0f 0s], DART 1.8 [0c 0q 0f 0s], Rapier 1.8 [0c 0q 0f 0s], SPlisHSPlasH 1.7 [0c 0q 0f 0s], Chaos 1.6 [0c 0q 0f 0s], RealFlow 1.6 [0c 0q 0f 0s], Havok Cloth 1.5 [0c 0q 0f 0s], Genesis 1.4 [0c 0q 4f 0s], Nape 1.2 [0c 0q 0f 0s], Karma 1.2 [0c 0q 5f 0s], Simulation Open Framework Architecture 1.2 [0c 0q 0f 0s], Farseer Physics 1.2 [0c 0q 0f 0s], Newton Game Dynamics 1.1 [197c 0q 0f 0s], OimoPhysics 1.1 [0c 0q 0f 0s], AGX Dynamics 1.1 [69c 0q 0f 0s], Planck.js 1.1 [0c 0q 2f 0s], Vortex 1.0 [117c 0q 5f 0s], BEPUphysics 1.0 [0c 0q 0f 0s], Jitter Physics 1.0 [0c 0q 0f 0s], ode4j 1.0 [0c 0q 0f 0s], JigLib 0.9 [0c 0q 0f 0s], ReactPhysics3D 0.9 [0c 0q 4f 0s], Endorphin 0.8 [553c 0q 0f 0s], Phyz 0.8 [31c 0q 0f 0s], Mantaflow 0.8 [0c 0q 0f 0s], Physac 0.8 [0c 0q 2f 614s], Brax 0.7 [0c 0q 0f 0s], dyn4j 0.7 [0c 0q 0f 0s], RaiSim 0.7 [0c 0q 0f 0s], Chaos Cloth 0.7 [0c 0q 0f 0s], Meqon 0.7 [30c 0q 0f 0s], PhysBAM 0.7 [0c 0q 0f 0s], OE-Cake! 0.6 [0c 0q 0f 0s], MBDyn 0.4 [0c 0q 4f 0s], Tiny Differentiable Simulator 0.4 [0c 0q 0f 0s], Tokamak 0.3 [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- MuJoCo: Memory leak -> Null pointer exception — hn "mujoco": 29 in the two years to 2024-12, 103 since (66 of them in the last 12 months), by 20 people before and 84 since in 76 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
