// The worker of one room (apart.ts). First the page it takes itself to be in, then the room.
import './apart-page';
import { progress } from '../../loading/progress';
import type { Ask, Tell } from './apart';
import { host } from './apart-host';
import { asking, packedBy, type Run } from './files';
import { Room, type RoomWindow } from './room';

const here = self as unknown as { postMessage(m: Tell, over: Transferable[]): void; close(): void; onmessage: ((e: MessageEvent<Ask>) => void) | null };
const tell = (m: Tell, over: Transferable[] = []) => here.postMessage(m, over);

/** The packed code: a script by indirect eval, a module from an address of its own. */
const run: Run = async (_, __, code, module) => {
  if (!module) return void (0, eval)(code.join(''));
  const url = URL.createObjectURL(new Blob(code, { type: 'text/javascript' }));
  try {
    await import(/* @vite-ignore */ url);
  } finally {
    URL.revokeObjectURL(url);
  }
};

asking.cache = 'force-cache';
progress.step = (_, step, share) => tell({ is: 'step', step, share }); // the loading screen is on the other side

here.onmessage = ((ask) => (e: MessageEvent<Ask>) => {
  if (e.data.do === 'open') Object.assign(document, { baseURI: e.data.base }); // whose files these are (files.ts)
  ask(e.data);
})(
  host({
    tell,
    make: ({ id, day, framing }, hooks) => new Room(id, day, framing, { ...hooks, source: packedBy(run), page: self as unknown as RoomWindow }),
    lift: (c) => (c as unknown as OffscreenCanvas).transferToImageBitmap(),
    end: () => here.close(),
  }),
);
