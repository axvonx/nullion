# Scoring: probability-distribution (Name a probability distribution)

224 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 3 | 0 |
| npe | 21 (9%) | 13 | 0 |
| leak | 12 (5%) | 28 | 0 |
| race | 17 (8%) | 57 | 0 |
| heisenbug | 172 (77%) | 123 | 0 |

Same tier as today: 138/224 (62%).

## Off-by-one (2)

normal 5.2 [64214c 1816q 1f 0s 0p], binomial 5.0* [32154c 0q 0f 0s 0p]

## Null pointer exception (21)

uniform 4.3 [12309c 161q 0f 0s 0p], Poisson 3.8 [46864c 719q 0f 0s 0p], exponential 3.7 [22451c 97q 0f 0s 0p], Pareto 2.9 [11658c 128q 0f 0s 0p], chi-squared 2.9 [15131c 650q 0f 0s 0p], geometric 2.9 [12269c 0q 0f 0s 0p], Student's t 2.8 [19895c 0q 0f 0s 0p], Bernoulli 2.8 [13659c 0q 0f 0s 0p], discrete uniform 2.7 [2451c 0q 0f 0s 0p], lognormal 2.6 [18211c 0q 0f 0s 0p], Gaussian mixture 2.6 [0c 37q 0f 0s 0p], gamma 2.4 [26083c 223q 2f 0s 0p], multivariate normal 2.4 [14279c 0q 0f 0s 0p], Erlang 2.4 [2565c 9699q 42f 0s 0p], categorical 2.3 [2047c 0q 0f 0s 0p], Zipf 2.3 [13010c 27q 2f 0s 0p], Weibull 2.2 [16573c 275q 0f 0s 0p], logistic 2.2 [3106c 0q 0f 0s 0p], multinomial 2.1 [5158c 0q 0f 0s 0p], beta 2.1 [20892c 85q 0f 0s 0p], negative binomial 1.9 [11094c 2620q 0f 0s 0p]^

## Memory leak (12)

Benford's law 1.9 [14671c 16q 0f 0s 0p], hypergeometric 1.8 [7908c 0q 0f 0s 0p], Laplace 1.8 [5447c 0q 0f 0s 0p], Cauchy 1.7 [12498c 0q 4f 0s 0p], Gumbel 1.6 [5526c 0q 0f 0s 0p], Maxwell-Boltzmann 1.5 [10393c 0q 0f 0s 0p], Dirichlet 1.5 [7758c 91q 0f 0s 0p], Kolmogorov 1.1 [0c 127q 0f 0s 0p], degenerate 1.1 [19476c 0q 15f 0s 0p], Pearson 0.7 [736c 155q 0f 0s 0p], Tweedie 0.4 [2591c 42q 0f 0s 0p], Hermite 0.3 [115c 40q 0f 0s 0p]

## Race condition (17)

triangular 1.9 [1803c 0q 0f 0s 0p], F-distribution 1.6 [4148c 0q 0f 0s 0p], Rayleigh 1.6 [4517c 0q 1f 0s 0p], truncated normal 1.6 [1845c 0q 0f 0s 0p], inverse gamma 1.3 [3170c 0q 0f 0s 0p], skew normal 1.3 [2564c 0q 0f 0s 0p], Poisson binomial 1.1 [1627c 0q 0f 0s 0p], generalized extreme value 1.1 [2624c 0q 0f 0s 0p], generalized Pareto 1.0 [1814c 0q 0f 0s 0p], stable 1.0 [1987c 0q 0f 0s 0p], beta-binomial 0.9 [3141c 0q 0f 0s 0p], inverse Gaussian 0.8 [1678c 0q 0f 0s 0p], von Mises 0.7 [1840c 0q 0f 0s 0p], Marchenko-Pastur 0.6 [2083c 0q 0f 0s 0p], Wishart 0.5 [2299c 0q 0f 0s 0p], Voigt 0.3 [2108c 0q 0f 0s 0p], Cantor 0.2 [936c 0q 30f 0s 0p]

## Heisenbug (172)

PERT 1.6 [857c 0q 0f 0s 0p], raised cosine 1.5 [207c 0q 0f 0s 0p], chi 1.4 [1490c 0q 0f 0s 0p], hyperexponential 1.4 [277c 0q 0f 0s 0p], half-normal 1.3 [1260c 0q 0f 0s 0p], trapezoidal 1.2 [154c 0q 0f 0s 0p], log-logistic 1.2 [983c 0q 0f 0s 0p], Lomax 1.2 [985c 0q 0f 0s 0p], logit-normal 1.1 [761c 0q 0f 0s 0p], Zipf-Mandelbrot 1.1 [818c 0q 0f 0s 0p], reciprocal 1.1 [486c 0q 0f 0s 0p], hypoexponential 1.1 [275c 0q 0f 0s 0p], Gaussian q-distribution 1.1 [43c 0q 0f 0s 0p], multivariate t 1.1 [848c 0q 0f 0s 0p], generalized normal 1.1 [1024c 0q 0f 0s 0p], log-Cauchy 1.1 [166c 0q 0f 0s 0p], complex normal 1.0 [844c 0q 0f 0s 0p], soliton 1.0 [89c 0q 1f 0s 0p], multivariate log-normal 1.0 [0c 0q 0f 0s 0p], logarithmic 1.0 [439c 0q 0f 0s 0p], Rice 1.0 [1181c 0q 1f 0s 0p], mixed Poisson 1.0 [382c 0q 0f 0s 0p], Yule-Simon 1.0 [314c 0q 0f 0s 0p], zero-truncated Poisson 1.0 [283c 0q 0f 0s 0p], Fréchet 0.9 [1162c 0q 0f 0s 0p], inverse chi-squared 0.9 [505c 0q 0f 0s 0p], noncentral chi-squared 0.9 [1361c 0q 0f 0s 0p], Wigner semicircle 0.9 [738c 0q 0f 0s 0p], hyperbolic 0.9 [156c 0q 0f 0s 0p], Dirichlet-multinomial 0.9 [864c 0q 0f 0s 0p], generalized beta 0.9 [272c 0q 0f 0s 0p], compound Poisson 0.8 [802c 0q 0f 0s 0p], half-Cauchy 0.8 [0c 0q 0f 0s 0p], noncentral t 0.8 [465c 0q 0f 0s 0p], normal-inverse-gamma 0.8 [422c 0q 0f 0s 0p], Irwin-Hall 0.8 [1273c 0q 0f 0s 0p], half-t 0.8 [27c 0q 0f 0s 0p], beta prime 0.8 [725c 0q 0f 0s 0p], Gompertz 0.7 [646c 0q 0f 0s 0p], Gamma/Gompertz 0.7 [56c 0q 0f 0s 0p], Skellam 0.7 [700c 0q 0f 0s 0p], arcsine 0.7 [590c 0q 0f 0s 0p], normal-gamma 0.7 [312c 0q 0f 0s 0p], negative hypergeometric 0.7 [640c 0q 0f 0s 0p], generalized gamma 0.7 [609c 0q 0f 0s 0p], Fisher's z 0.7 [196c 0q 0f 0s 0p], Rademacher 0.7 [1122c 0q 0f 0s 0p], phase-type 0.7 [369c 0q 0f 0s 0p], noncentral F 0.7 [159c 0q 0f 0s 0p], exponentially modified Gaussian 0.7 [972c 0q 0f 0s 0p], matrix normal 0.7 [524c 0q 0f 0s 0p], folded normal 0.7 [709c 0q 0f 0s 0p], generalized logistic 0.6 [252c 0q 0f 0s 0p], log-Laplace 0.6 [135c 0q 0f 0s 0p], relaxed Bernoulli 0.6 [0c 0q 0f 0s 0p], rectified Gaussian 0.6 [135c 0q 0f 0s 0p], K-distribution 0.6 [315c 0q 0f 0s 0p], scaled inverse chi-squared 0.6 [189c 0q 0f 0s 0p], Lévy 0.6 [1390c 0q 0f 0s 0p], Conway-Maxwell-Poisson 0.6 [370c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
