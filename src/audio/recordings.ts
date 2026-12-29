import { fetched } from '#src/data/fetched';

/** A phone's speaker loses what critters and props do beside an answer, so they are somewhat louder there (owner, 2026-12-25; +9 dB, to be heard on the owner's phone). */
export const PHONE_ACTS = 2.8;
export const onPhone = (): boolean => window.matchMedia?.('(pointer: coarse)').matches ?? false;

/** Reads recordings without waiting for the first tap; null in a browser that can't. */
export const makeReader = (): OfflineAudioContext | null => (typeof OfflineAudioContext === 'undefined' ? null : new OfflineAudioContext(2, 1, 44100));

/** Recordings by id, once they are here. */
export class Recordings<Id extends string> {
  private readonly got = new Map<Id, AudioBuffer>();

  get(id: Id): AudioBuffer | undefined {
    return this.got.get(id);
  }

  /** Fetches one. False if it can't be had (offline, or a browser that can't read it), which is said in the console as `missing`. */
  async load(reader: OfflineAudioContext, id: Id, url: string, missing: string): Promise<boolean> {
    try {
      const got = await fetched(url, id);
      this.got.set(id, await reader.decodeAudioData(await got.arrayBuffer()));
      return true;
    } catch (e) {
      console.warn(`sound: no recording ${missing}: ${String(e)}`);
      return false;
    }
  }
}
