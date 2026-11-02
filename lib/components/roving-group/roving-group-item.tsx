import { useCallback, useId, type KeyboardEvent } from 'react';
import { Native, type NativeProps } from '@components';
import { clamp, composeHandlers, match } from '@utils';
import { RovingGroup } from './roving-group';

const NAV_KEYS = ['Home', 'End', 'PageDown', 'PageUp'];
const NAV_DIR = {
  horizontal: ['ArrowLeft', 'ArrowRight'],
  vertical: ['ArrowUp', 'ArrowDown'],
};

const DISPLAY_NAME = 'RovingGroup.Item';

type RovingGroupItemProps = NativeProps<'div'> & {
  disabled?: boolean;
};

export const RovingGroupItem = (inProps: RovingGroupItemProps) => {
  const { onMouseDown, onFocus, onKeyDown, ...props } = inProps;

  const context = RovingGroup.useContext(DISPLAY_NAME);
  const { dir, orientation, currentId, onCurrentIdChange } = context;

  const autoId = useId();
  const id = props.id || autoId;
  const disabled = props.disabled || context.disabled || false;

  const isCurrent = id === currentId;
  const currentIndex = isCurrent ? 0 : -1;
  const index = currentId ? currentIndex : 0;

  const [CollectionItem, getItems] = RovingGroup.useCollection();

  const handleKeyDown = useCallback(
    ({ key, target, ...event }: KeyboardEvent) => {
      if (
        disabled ||
        target !== event.currentTarget ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      const rtl = orientation === 'horizontal' && dir === 'rtl';
      const DIR_KEYS = NAV_DIR[orientation];
      const [KEY_PREV, KEY_NEXT] = rtl ? [...DIR_KEYS].reverse() : DIR_KEYS;

      if ([KEY_PREV, KEY_NEXT, ...NAV_KEYS].includes(key)) {
        const items = getItems().filter((i) => !i.disabled);
        const current = items.findIndex((i) => i.element === target);
        const last = items.length - 1;

        const next = match(key, {
          Home: 0,
          End: last,
          PageUp: Math.max(current - 10, 0),
          PageDown: Math.min(current + 10, last),
          [KEY_PREV!]: clamp(current - 1, 0, last, true),
          [KEY_NEXT!]: clamp(current + 1, 0, last, true),
        });

        const candidate = items[next!];
        setTimeout(() => candidate?.element.focus());

        event.preventDefault?.();
      }
    },
    [disabled, dir, orientation, getItems]
  );

  return (
    <CollectionItem disabled={disabled}>
      <Native.div
        data-active={isCurrent ? '' : undefined}
        id={id}
        tabIndex={disabled ? -1 : index}
        {...props}
        onMouseDown={composeHandlers(onMouseDown, (event) => {
          if (disabled) event.preventDefault();
          else onCurrentIdChange(id);
        })}
        onFocus={composeHandlers(onFocus, () => onCurrentIdChange(id))}
        onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
      />
    </CollectionItem>
  );
};

RovingGroupItem.displayName = DISPLAY_NAME;
