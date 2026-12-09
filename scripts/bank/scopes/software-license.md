# Scope: Name a software license
id: software-license · by: claude (draft: the owner may veto any line)
subtitle: Published licenses, code or content; name a specific one, not a family or a company EULA

A named license under which software is distributed, taken from the SPDX license list or an established published license. The license's full name or its SPDX identifier counts, but not a version pinned to a particular project or a clause or exception that only modifies another license. Each entry names one license family or one standalone license, so MIT and GPL-2.0 are separate answers.

## Sub-kinds
- permissive: MIT, BSD-2-Clause, BSD-3-Clause, Apache-2.0, ISC, Zlib, Boost-1.0, X11
- copyleft: GPL-2.0, GPL-3.0, LGPL-2.1, AGPL-3.0, MPL-2.0, EPL-2.0, CDDL-1.0
- public-domain dedications and do-what-you-want: Unlicense, CC0-1.0, WTFPL, GLWTPL
- source-available and network-restricted: SSPL-1.0, BUSL-1.1, Elastic-2.0, Commons Clause (as published by its authors)
- academic, historical and joke: Beerware, Sendmail, Spencer-86, Vim, NTP, Fair, Naumen

## In
- Any license in the SPDX license list whose entry names a standalone license.
- Established published licenses not in SPDX, such as the Commons Clause or the Historical Permission Notice and Disclaimer.
- Licenses named by their full title (GNU General Public License) or by their SPDX identifier (GPL-3.0-only).
- Dual-licensed software's licenses, each named on its own.

## Out
- License exceptions and linking clauses on their own: Classpath exception, LLVM exception, GCC runtime exception.
- Legal concepts and practices: copyleft, public domain, dual licensing, fair use, copyright.
- Organisations and people: OSI, FSF, Creative Commons as an entity, the authors of a license.
- Proprietary end-user license agreements from a single company (Windows EULA, Adobe EULA).
- Patent grants and software patents.
- License-checking tools and scanners: Licensee, ScanCode, FOSSA, REUSE, SPDX tooling.
- License files and headers: LICENSE, COPYING, per-file boilerplate, SPDX expressions such as GPL-2.0-or-later.

## Examples
- off-by-one: MIT, GPL-2.0, Apache-2.0, BSD-3-Clause
- npe: Unlicense, LGPL-2.1, MPL-2.0, Zlib
- leak: EPL-2.0, OSL-3.0, Artistic-2.0, CDDL-1.0, Sleepycat
- race: CECILL-2.1, Beerware, NPL-1.1, Watcom-1.0
- heisenbug: Spencer-86, Crossword, Naumen, Fair, NTP

## Rulings
- 2026-12-09 · Creative Commons is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- Creative Commons: family → redirect (not built yet; no guess spent)
