/** A model cannot be shown, and nothing is wrong with the game: a file did not arrive, or the browser has no WebGL. The still stays. Any other error is a bug. */
export class Missing extends Error {}

/** What a file brings, if it arrives. */
export async function arrives<T>(file: Promise<T>, what: string): Promise<T> {
  try {
    return await file;
  } catch (e) {
    if (e instanceof Missing) throw e;
    throw new Missing(`models: ${what} did not arrive`, { cause: e });
  }
}
