# Scope: Name a probability distribution
id: probability-distribution · by: claude (draft: the owner may veto any line)

A named probability distribution: a specific, named law that assigns probabilities to the outcomes of a random variable, as found in statistics texts, scipy.stats, R, Stan, Boost.Math or papers. It covers discrete and continuous univariate families as well as named multivariate ones, and common aliases count as the same answer (Gaussian for normal). Stochastic processes and statistical tests are not distributions, even when they are built from or named after one.

## Sub-kinds
- continuous univariate: normal, exponential, gamma, beta, Weibull, Cauchy, Laplace, lognormal, Pareto, Gumbel, Kumaraswamy
- discrete univariate: binomial, Poisson, geometric, negative binomial, hypergeometric, Bernoulli, Zipf, Skellam
- sampling distributions: Student's t, chi-squared, F, Wishart
- multivariate: multivariate normal, Dirichlet, multinomial, Wishart, LKJ
- directional and circular: von Mises, von Mises-Fisher, wrapped Cauchy
- mixture and compound named families: beta-binomial, zero-inflated Poisson, Gaussian mixture

## In
- Named families, with or without parameters fixed (normal, standard normal).
- Common aliases and spelling variants: Gaussian, Student t, chi-square, Erlang, Bell curve is not a name, but "Gaussian" is.
- Special cases that carry their own name: uniform, Rayleigh, Erlang, Bernoulli.
- Discrete, continuous, mixed, univariate and multivariate laws alike.
- Truncated or folded named variants when they have their own name (half-normal, folded normal).

## Out
- Stochastic processes: Wiener process, Poisson process, Markov chain, Gaussian process.
- Statistical tests: t-test, chi-squared test, Kolmogorov-Smirnov, Mann-Whitney.
- Functions of a distribution rather than a distribution: PDF, CDF, characteristic function, likelihood.
- Generic descriptions: "skewed distribution", "heavy-tailed", "bimodal".
- Samplers and algorithms: Box-Muller, Metropolis-Hastings, inverse transform sampling.
- One-off fitted or empirical distributions: a histogram, a posterior for one dataset, a kernel density estimate.
- Prior or model names that are not distributions: Bayesian network, hidden Markov model.

## Examples
- off-by-one: normal, uniform, binomial, Poisson, exponential
- npe: Bernoulli, geometric, gamma, beta, chi-squared
- leak: Student's t, Weibull, lognormal, Cauchy, multinomial
- race: Dirichlet, Pareto, Laplace, hypergeometric, Gumbel
- heisenbug: Kumaraswamy, Skellam, von Mises-Fisher, LKJ, zero-inflated Poisson
