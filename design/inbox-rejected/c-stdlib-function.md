# Rejected from the c-stdlib-function Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- strndup (suggested: race) — strndup is POSIX; only added to ISO C in C23? Actually C23 added strdup/strndup, so uncertain

## 2026-12-25

- abs, labs, llabs (suggested: off-by-one) — A list of several functions, not one name.
- abs, labs, llabs, imaxabs (suggested: off-by-one) — A list of several functions, not one name.
- acos, acosf, acosl (suggested: npe) — A list of several functions, not one name.
- acosh, acoshf, acoshl (suggested: leak) — A list of several functions, not one name.
- asin, asinf, asinl (suggested: npe) — A list of several functions, not one name.
- asinh, asinhf, asinhl (suggested: leak) — A list of several functions, not one name.
- copysign, copysignf, copysignl (suggested: race) — Three names joined in one phrase, not a single answer.
- cos, cosf, cosl (suggested: npe) — Three names joined in one phrase, not a single answer.
- cosh, coshf, coshl (suggested: leak) — Three names joined in one phrase, not a single answer.
- div, ldiv, lldiv (suggested: off-by-one) — List of several functions, not one name.
- div, ldiv, lldiv, imaxdiv (suggested: off-by-one) — List of several functions, not one name.
- erf, erff, erfl (suggested: npe) — List of several functions, not one name.
- erfc, erfcf, erfcl (suggested: race) — List of several functions, not one name.
- log logf logl (suggested: off-by-one) — Lists several functions; not a single typeable name.
- log10 log10f log10l (suggested: npe) — Lists several functions; not a single typeable name.
- log1p log1pf log1pl (suggested: race) — Lists several functions; not a single typeable name.
- log1p logp1 (suggested: race) — Lists two functions; not a single typeable name.
- log2 log2f log2l (suggested: npe) — Lists several functions; not a single typeable name.
- logb logbf logbl (suggested: race) — Lists several functions; not a single typeable name.
- modf, modff, modfl (suggested: leak) — Lists several functions; not a single typeable name.
- nan, nanf, nanl (suggested: leak) — Lists several functions; not a single typeable name.
- nearbyint, nearbyintf, nearbyintl (suggested: race) — Lists several functions; not a single typeable name.
- nextafter, nexttoward (suggested: race) — Lists two functions; not a single typeable name.
- nextup, nextdown (suggested: heisenbug) — Lists two functions; not a single typeable name.
- nextup, nextupf, nextupl, nextdown, nextdownf, nextdownl (suggested: heisenbug) — Lists several functions; not a single typeable name.
- pow, powf, powl (suggested: npe) — A list of three names, not one typeable answer.
