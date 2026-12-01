import type { KeyboardEvent } from 'react';
import { match } from '@lib/utils';
import type { Direction, Orientation } from './roving-group-scope';

type FocusIntentOptions = {
  event: KeyboardEvent;
  dir: Direction;
  orientation: Orientation | 'both';
};

type FocusIntent = 'prev' | 'next' | 'first' | 'last' | 'prevStep' | 'nextStep';

export function getFocusIntent(
  options: FocusIntentOptions
): FocusIntent | undefined {
  const { event, dir, orientation } = options;
  const isRtl = dir === 'rtl';
  const isVertical = ['vertical', 'both'].includes(orientation);
  const isHorizontal = ['horizontal', 'both'].includes(orientation);

  return match(event.key, {
    Home: 'first',
    End: 'last',
    PageUp: 'prevStep',
    PageDown: 'nextStep',
    ArrowUp: isVertical ? 'prev' : undefined,
    ArrowDown: isVertical ? 'next' : undefined,
    ArrowLeft: isHorizontal ? (isRtl ? 'next' : 'prev') : undefined,
    ArrowRight: isHorizontal ? (isRtl ? 'prev' : 'next') : undefined,
    default: undefined,
  });
}
