import { useCallback, useId, type KeyboardEvent } from 'react';
import { Native, type NativeProps } from '@lib/components';
import { clamp, composeHandlers, match } from '@lib/utils';
import { getFocusIntent } from './get-focus-intent';
import {
  ROVING_GROUP_NAME,
  RovingGroupCollectionItem,
  useRovingGroupCollection,
  useRovingGroupContext,
} from './roving-group-scope';

const DISPLAY_NAME = `${ROVING_GROUP_NAME}.Item`;

type RovingGroupItemProps = NativeProps<'div'> & {
  rovingId?: string;
  active?: boolean;
  disabled?: boolean;
};

export const RovingGroupItem = (inProps: RovingGroupItemProps) => {
  const {
    rovingId: rovingIdProp,
    active,
    disabled,
    onPointerDown,
    onFocus,
    onKeyDown,
    ...props
  } = inProps;

  const context = useRovingGroupContext(DISPLAY_NAME);
  const { dir, orientation, currentId, onCurrentIdChange } = context;

  const autoId = useId();
  const rovingId = rovingIdProp || props.id || autoId;

  const isActive = active || false;
  const isDisabled = disabled || context.disabled || false;

  const isCurrent = rovingId === currentId;
  const tabIndex = isCurrent ? 0 : -1;

  const getItems = useRovingGroupCollection();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (
        isDisabled ||
        event.target !== event.currentTarget ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      const intent = getFocusIntent({ event, dir, orientation });
      if (intent) {
        const items = getItems().filter((i) => !i.disabled);
        const current = items.findIndex((i) => i.element === event.target);
        const last = items.length - 1;

        const next = match(intent, {
          first: 0,
          last,
          prev: clamp(current - 1, 0, last, true),
          next: clamp(current + 1, 0, last, true),
          prevStep: Math.max(current - 10, 0),
          nextStep: Math.min(current + 10, last),
        });

        const candidate = items[next!];
        setTimeout(() => candidate?.element.focus());

        event.preventDefault?.();
      }
    },
    [dir, orientation, isDisabled, getItems]
  );

  const isHorizontal = orientation === 'horizontal';
  const Comp = isHorizontal ? Native.span : Native.div;

  return (
    <RovingGroupCollectionItem
      id={rovingId}
      active={isActive}
      disabled={isDisabled}
    >
      <Comp
        tabIndex={isDisabled ? -1 : tabIndex}
        {...props}
        onPointerDown={composeHandlers(onPointerDown, (event) => {
          if (isDisabled) event.preventDefault();
          else onCurrentIdChange(rovingId);
        })}
        onFocus={composeHandlers(onFocus, () => {
          if (isDisabled) return;
          onCurrentIdChange(rovingId);
        })}
        onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
      />
    </RovingGroupCollectionItem>
  );
};

RovingGroupItem.displayName = DISPLAY_NAME;
