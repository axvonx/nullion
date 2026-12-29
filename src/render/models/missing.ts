import { didNotLoad } from '#src/data/chunk-load';

/** A model cannot be shown, and nothing is wrong with the game: a file did not arrive, or the browser has no WebGL. The still stays. Any other error is a bug. */
export class Missing extends Error {
  constructor(readonly code: 'file' | 'graphics', message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'Missing';
  }
}

/** What a file brings, if it arrives. For an import(), which can fail in other ways too, see brings(). */
export async function arrives<T>(file: Promise<T>, what: string): Promise<T> {
  try {
    return await file;
  } catch (e) {
    if (e instanceof Missing) throw e;
    throw new Missing('file', `models: ${what} did not arrive`, { cause: e });
  }
}

/** What an import() brings, if its file arrives. What a module throws as it starts is a bug, and stays one. */
export async function brings<T>(module: Promise<T>, what: string): Promise<T> {
  return module.catch((e: unknown) => {
    if (didNotLoad(e)) throw new Missing('file', `models: ${what} did not arrive`, { cause: e });
    throw e;
  });
}
