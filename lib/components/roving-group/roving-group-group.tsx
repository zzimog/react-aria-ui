import { useCallback, type KeyboardEvent } from 'react';
import { Native, type NativeProps } from '@lib/components';
import { composeHandlers, focus } from '@lib/utils';
import {
  ROVING_GROUP_NAME,
  RovingGroupContext,
  useRovingGroupCollection,
  useRovingGroupContext,
  type Direction,
  type Orientation,
} from './roving-group-scope';

const DISPLAY_NAME = `${ROVING_GROUP_NAME}.Group`;

type RovingGroupGroupProps = NativeProps<'div'> & {
  dir?: Direction;
  orientation?: Orientation;
  disabled?: boolean;
};

export const RovingGroupGroup = (inProps: RovingGroupGroupProps) => {
  const {
    orientation: orientationProp,
    disabled,
    onKeyDownCapture,
    ...props
  } = inProps;

  const context = useRovingGroupContext(DISPLAY_NAME);
  const isDisabled = disabled || context.disabled;

  const dir = props.dir || context.dir;

  const orientation = orientationProp || context.orientation;
  const isCrossOrient = orientation !== context.orientation;

  const getItems = useRovingGroupCollection();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const isRtl = dir === 'rtl';
      const isHorizontal = ['horizontal', 'both'].includes(orientation);
      const isVertical = ['vertical', 'both'].includes(orientation);

      const PREV_KEYS = [
        isVertical ? 'ArrowUp' : null,
        isHorizontal ? (isRtl ? 'ArrowRight' : 'ArrowLeft') : null,
      ];

      const NEXT_KEYS = [
        isVertical ? 'ArrowDown' : null,
        isHorizontal ? (isRtl ? 'ArrowLeft' : 'ArrowRight') : null,
      ];

      if (isCrossOrient && [...PREV_KEYS, ...NEXT_KEYS].includes(event.key)) {
        const container = event.currentTarget;
        const [first, ...others] = getItems()
          .filter((i) => !i.disabled && container.contains(i.element))
          .map((i) => i.element);
        const [last] = others.reverse();

        const isFirst = event.target === first;
        const isLast = event.target === last;
        let target: HTMLElement | undefined;

        if (isFirst && PREV_KEYS.includes(event.key)) {
          target = first;
          event.preventDefault();
        } else if (isLast && NEXT_KEYS.includes(event.key)) {
          target = last;
          event.preventDefault();
        }

        setTimeout(() => focus(target));
      }
    },
    [dir, orientation, isCrossOrient, getItems]
  );

  return (
    <RovingGroupContext
      {...context}
      dir={dir}
      orientation={isCrossOrient ? 'both' : orientation}
      disabled={isDisabled}
    >
      <Native.div
        {...props}
        onKeyDownCapture={composeHandlers(onKeyDownCapture, handleKeyDown)}
      />
    </RovingGroupContext>
  );
};

RovingGroupGroup.displayName = DISPLAY_NAME;
