# Scoring: fractal (Name a fractal)

63 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (5%) | 0 | 0 |
| npe | 8 (13%) | 12 | 0 |
| leak | 2 (3%) | 7 | 0 |
| race | 6 (10%) | 26 | 0 |
| heisenbug | 44 (70%) | 18 | 0 |

Same tier as today: 25/63 (40%).

## Off-by-one (3)

Mandelbrot set 5.5 [30143c 369q 1f 0s 0p], Koch snowflake 5.0* [7329c 0q 0f 0s 0p], Julia set 5.0* [6460c 12636q 22f 0s 0p]

## Null pointer exception (8)

Sierpiński triangle 4.0 [13485c 0q 0f 0s 0p], Sierpiński carpet 3.0* [3472c 0q 0f 0s 0p], Hilbert curve 2.3 [10797c 67q 0f 0s 0p], Cantor set 2.2 [6955c 0q 0f 0s 0p], Sierpiński curve 2.2 [1164c 0q 0f 0s 0p], Barnsley fern 2.1 [2110c 0q 0f 0s 0p], Menger sponge 2.0 [6994c 0q 0f 0s 0p], Fractal canopy 2.0* [523c 0q 0f 0s 0p]

## Memory leak (2)

Lorenz attractor 1.9 [8605c 18q 1f 0s 0p], Alexander horned sphere 0.4 [6652c 0q 0f 0s 0p]

## Race condition (6)

Dragon curve 1.8 [4387c 0q 0f 0s 0p], Mandelbulb 1.8 [2919c 0q 0f 0s 0p], Newton fractal 1.8 [1662c 0q 0f 0s 0p], Peano curve 1.7 [2152c 0q 0f 0s 0p], Burning Ship 1.2 [1574c 0q 0f 0s 0p], Apollonian gasket 1.2 [2005c 0q 0f 0s 0p]

## Heisenbug (44)

Pythagoras tree 1.7 [544c 0q 0f 0s 0p], H-tree 1.6 [695c 0q 1f 0s 0p], Diffusion-limited aggregation 1.6 [851c 0q 0f 0s 0p], Fractal flame 1.6 [594c 0q 0f 0s 0p], Moore curve 1.5 [644c 0q 0f 0s 0p], Rössler attractor 1.4 [1163c 0q 0f 0s 0p], Multibrot set 1.4 [461c 0q 0f 0s 0p], Chen attractor 1.4 [0c 0q 0f 0s 0p], Sierpiński tetrahedron 1.4 [0c 0q 3f 0s 0p], Hénon attractor 1.3 [1246c 0q 0f 0s 0p], Mandelbox 1.3 [528c 0q 0f 0s 0p], Hofstadter's butterfly 1.1 [1490c 0q 0f 0s 0p], T-square 1.1 [380c 0q 0f 0s 0p], Lévy C curve 1.0 [594c 0q 0f 0s 0p], Vicsek fractal 1.0 [539c 0q 0f 0s 0p], Gosper curve 1.0 [769c 0q 0f 0s 0p], Duffing attractor 1.0 [62c 0q 0f 0s 0p], Brownian tree 1.0 [194c 0q 0f 0s 0p], Quaternion Julia set 1.0 [0c 0q 0f 0s 0p], N-flake 1.0 [493c 0q 0f 0s 0p], Ikeda attractor 0.9 [253c 0q 0f 0s 0p], Lyapunov fractal 0.9 [417c 0q 0f 0s 0p], Tinkerbell map 0.9 [637c 0q 0f 0s 0p], Minkowski sausage 0.9 [402c 0q 0f 0s 0p], Clifford attractor 0.9 [0c 0q 0f 0s 0p], De Jong attractor 0.8 [0c 0q 0f 0s 0p], Fibonacci word fractal 0.8 [341c 0q 0f 0s 0p], Smith–Volterra–Cantor set 0.7 [1213c 0q 0f 0s 0p], Blancmange curve 0.7 [1119c 0q 0f 0s 0p], Hopalong attractor 0.7 [0c 0q 0f 0s 0p], Apollonian sphere packing 0.7 [272c 0q 0f 0s 0p], Rucklidge attractor 0.7 [0c 0q 0f 0s 0p], Tricorn 0.6 [572c 0q 0f 0s 0p], Aizawa attractor 0.6 [0c 0q 0f 0s 0p], Burke-Shaw attractor 0.6 [0c 0q 0f 0s 0p], Lute of Pythagoras 0.5 [221c 0q 0f 0s 0p], Rikitake attractor 0.5 [0c 0q 0f 0s 0p], Thomas' cyclically symmetric attractor 0.5 [222c 0q 0f 0s 0p], Nova fractal 0.5 [0c 0q 0f 0s 0p], Halvorsen attractor 0.5 [0c 0q 0f 0s 0p], Mosely snowflake 0.4 [127c 0q 0f 0s 0p], De Rham curve 0.4 [412c 0q 0f 0s 0p], Rauzy fractal 0.3 [223c 0q 0f 0s 0p], Antoine's necklace 0.3 [827c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
