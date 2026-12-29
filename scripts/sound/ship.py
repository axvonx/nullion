#!/usr/bin/env python3
"""ship.py <recording.wav|flac>... acts|ways: finished recordings -> the game's AAC files, src/audio/<acts|ways>/<name>.m4a.

The game's copies are lossy, so the lossless one goes to .lavish/sound3d/src/masters/ (outside git) first; never re-encode from an .m4a.
Chrome, Firefox and WebKit all take off the encoder's padding, so times in acts.json and ways.json hold (measured 2026-12-29)."""
import pathlib
import shutil
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
MASTERS = REPO / '.lavish/sound3d/src/masters'


def main():
    *files, kind = sys.argv[1:]
    if kind not in ('acts', 'ways') or not files:
        sys.exit(__doc__)
    if not MASTERS.is_dir():
        sys.exit(f'no {MASTERS}: run this in the main checkout, where the masters are')
    for f in map(pathlib.Path, files):
        master = MASTERS / f.name
        if f.resolve() != master.resolve():
            shutil.copy2(f, master)
        out = REPO / 'src/audio' / kind / f'{f.stem}.m4a'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(master), '-c:a', 'aac', '-b:a', '128k', '-map_metadata', '-1',
                        '-fflags', '+bitexact', '-movflags', '+faststart', str(out)], check=True)
        print(out.relative_to(REPO), out.stat().st_size // 1000, 'kB')


if __name__ == '__main__':
    main()
