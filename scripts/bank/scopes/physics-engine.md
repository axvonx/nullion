# Scope: Name a physics engine
id: physics-engine · by: claude (draft: the owner may veto any line)
subtitle: The physics library itself, not a game engine, robot simulator, or a binding/wrapper

A named software library or program that steps a physics simulation (rigid bodies, collisions, joints, cloth, particles or fluids) under its own project name, as people say it in games, robotics, web work or research. Current or historical, open or proprietary, in any language or platform. The engine is the simulator itself, not the game, the robot or the scene it runs.

## Sub-kinds
- rigid-body engines for games: Box2D, Chipmunk, Bullet, PhysX, Havok, Jolt Physics, Rapier, Chaos (Unreal), Newton Game Dynamics
- web and JavaScript engines: Matter.js, Cannon.js, Planck.js (a Box2D port), p2.js, Ammo.js (a Bullet port)
- robotics and multibody dynamics: MuJoCo, ODE (Open Dynamics Engine), DART, Simbody
- particles, soft bodies and fluids: NVIDIA Flex, LiquidFun, Obi
- differentiable and machine-learning simulators: Brax, Genesis
- historic and engine-internal physics: Karma (Unreal Engine 2 and 3), Godot Physics

## In
- Any engine known by its own name, including separately named ports of another engine (Planck.js, Ammo.js).
- Engines that ship inside a game engine when they have their own name (PhysX in Unity, Chaos in Unreal, Havok in Source).
- Historic and discontinued engines that the docs or press call a physics engine (Karma).

## Out
- Game engines themselves (Unity, Unreal, Godot): the physics engine is the part, not the whole.
- Collision-only libraries that never step a simulation (FCL, libccd, PQP).
- Language bindings named as language plus engine (pybox2d, PyBullet, pymunk), and wrappers that only call a named engine.
- Simulators built on an engine (Gazebo, Webots, Isaac Sim) and molecular-dynamics codes (GROMACS, LAMMPS, OpenMM), which are scientific simulators rather than physics engines.
- Techniques and methods (Verlet integration, position-based dynamics, Runge-Kutta), and individual demos or scenes.

## Examples
- off-by-one: Box2D, Bullet, PhysX, Havok, Matter.js
- npe: Chipmunk, Rapier, Jolt Physics, MuJoCo, Cannon.js
- leak: ODE, DART, Chaos, Planck.js, Karma
- race: LiquidFun, NVIDIA Flex, Simbody, Brax, Obi
- heisenbug: Newton Game Dynamics, p2.js, Genesis, Godot Physics, Ammo.js
