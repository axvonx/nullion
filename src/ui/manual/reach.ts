import { enforce } from '../../core/enforce';
import { DAILY_LAYERS, ENDLESS_LAYERS, type Layer } from '../../core/layers';
import { text } from '../../text';

/** What a sealed drawer says of how to open it. */
export function howToReach(layer: string): string {
  const from = (stack: readonly Layer[]) => stack.find((l) => l.id === layer)?.from, daily = from(DAILY_LAYERS), endless = from(ENDLESS_LAYERS);
  if (daily !== undefined && endless !== undefined) return text('cabinet.sealed.both', { daily, endless });
  if (daily !== undefined) return text('cabinet.sealed.daily', { daily });
  enforce(endless !== undefined, `Field Manual: the sealed drawer ${layer} is no layer of the stack`);
  return text('cabinet.sealed.endless', { endless });
}
