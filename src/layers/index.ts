import { byLayer, type LayerId } from '#src/core/layers';
import { LAYER_META } from './meta';
import { LAYER_SOUND } from './sound';
import type { LayerArt } from './types';

/** Every layer's presentation in one object each. */
export const LAYER_ART: Record<LayerId, LayerArt> = byLayer((id) => ({ ...LAYER_META[id], sound: LAYER_SOUND[id] }));
