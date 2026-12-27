"""slow.py <factor> <part of the command line>: makes every page process of one Chrome that many times slower, all its threads alike.

Chrome's own slowdown (Emulation.setCPUThrottlingRate) reaches the page's thread only: a worker beside it would run at full speed.
This stops and continues the processes, a few milliseconds at a time. Give the run's own --user-data-dir, so no other Chrome is touched.
"""
import os
import signal
import subprocess
import sys
import time

FACTOR, MARK = float(sys.argv[1]), sys.argv[2]
RUN_S = 0.002
assert "nlag-" in MARK, "only a Chrome that the measuring tools started"


def pids() -> list[int]:
    rows = subprocess.run(["ps", "-axo", "pid=,command="], capture_output=True, text=True, check=True).stdout.splitlines()
    return [int(r.split(None, 1)[0]) for r in rows if MARK in r and "--type=renderer" in r]


def tell(to: list[int], what: signal.Signals) -> None:
    for p in to:
        try:
            os.kill(p, what)
        except ProcessLookupError:
            pass  # that page has closed


found, looked = pids(), time.monotonic()
signal.signal(signal.SIGTERM, lambda *_: sys.exit())
try:
    while found:
        t0 = time.monotonic()
        time.sleep(RUN_S)
        ran = time.monotonic() - t0
        tell(found, signal.SIGSTOP)
        time.sleep(ran * (FACTOR - 1))  # by what it really had, so that the share holds
        tell(found, signal.SIGCONT)
        if t0 - looked > 2:
            found, looked = pids(), t0
finally:
    tell(found, signal.SIGCONT)
