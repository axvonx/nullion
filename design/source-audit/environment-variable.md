# Source audit: environment-variable (Name an environment variable)

Status draft, 164 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Locale and time · ~10 in bank · 1 verified missing

Missing: LC_IDENTIFICATION

- ✓ url `https://man7.org/linux/man-pages/man7/locale.7.html`: HTTP 200, 24731 bytes, naming 1 of the missing (LC_IDENTIFICATION): needs fetching (fetch-references.py) and an extract
- ✓ local `refs/git/man-pages/man7/locale.7`: a file (12123 bytes) naming 1 of the missing (LC_IDENTIFICATION): needs an extract regex to harvest

## POSIX and shell basics · ~19 in bank · 0 verified missing

- ✓ local `refs/git/man-pages/man7/environ.7`: a file (8495 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap08.html`: HTTP 200, 35782 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Dynamic loader and libc · ~14 in bank · 0 verified missing

- ✓ url `https://man7.org/linux/man-pages/man8/ld.so.8.html`: HTTP 200, 41368 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ local `refs/git/man-pages/man8/ld.so.8`: a file (28174 bytes) naming 0 of the missing: needs an extract regex to harvest

## Toolchain · ~20 in bank · 0 verified missing

- ✓ url `https://gcc.gnu.org/onlinedocs/gcc/Environment-Variables.html`: HTTP 200, 18746 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.gnu.org/software/make/manual/make.html`: HTTP 200, 1064614 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Runtime and language environment · ~17 in bank · 0 verified missing

- ✓ url `https://docs.python.org/3/using/cmdline.html`: HTTP 200, 172284 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/cpython/Doc/using/cmdline.rst`: no such path under ~/nullion-corpora
- ✓ url `https://pkg.go.dev/cmd/go`: HTTP 200, 258118 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Session and desktop · ~14 in bank · 0 verified missing

- ✓ url `https://specifications.freedesktop.org/basedir-spec/latest/`: HTTP 200, 19972 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ local `src/systemd/man/systemd.exec.xml`: a file (357883 bytes) naming 0 of the missing: needs an extract regex to harvest

## Windows · ~18 in bank · 0 verified missing

- ✓ url `https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-recognized-environment-variables`: HTTP 200, 65660 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY
