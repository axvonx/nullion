import { sameShape, store } from '#src/storage';

/**
 * Whether the player has been through "Here goes Nothing" (docs/void.md): it unlocks the fast-travel hole beside the
 * prompt in Endless. The debug build only, for now; the inspector's toggle sets it by hand.
 */
const saved = store.live('void.entered', sameShape({ on: false }), { on: false });

export const voidEntered = {
  isOn: () => saved.get().on,
  set: (on: boolean) => saved.set({ on }),
};
