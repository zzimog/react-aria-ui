import { useId, type MouseEvent } from 'react';
import { Native, RovingGroup, type NativeProps } from '@lib/components';
import { useCallbackRef } from '@lib/hooks';
import { composeHandlers } from '@lib/utils';
import { MENU_NAME, useMenuContext, useMenuGroupContext } from './menu-scope';

const DISPLAY_NAME = `${MENU_NAME}.Item`;

type ItemSelectEvent = CustomEvent<{ defaultEvent: MouseEvent }>;

type MenuItemProps = NativeProps<'button'> & {
  onItemSelect?(event: ItemSelectEvent): void;
};

export const MenuItem = (inProps: MenuItemProps) => {
  const { disabled, onItemSelect, onPointerOver, onClick, ...props } = inProps;

  const context = useMenuContext(DISPLAY_NAME);
  const groupContext = useMenuGroupContext();

  const autoId = useId();
  const isDisabled = disabled || groupContext?.disabled || context.disabled;

  const handleItemSelect = useCallbackRef(onItemSelect);

  return (
    <RovingGroup.Item asChild id={props.id || autoId} disabled={isDisabled}>
      <Native.button
        id={autoId}
        role="menuitem"
        {...props}
        disabled={isDisabled}
        onPointerOver={composeHandlers(onPointerOver, (event) => {
          event.currentTarget.focus();
        })}
        onClick={composeHandlers(onClick, (event) => {
          const target = event.currentTarget;
          const type = `${DISPLAY_NAME}.onSelect`;
          const selectEvent = new CustomEvent(type, {
            bubbles: false,
            cancelable: true,
            detail: { defaultEvent: event },
          });

          const handler = handleItemSelect as (e: Event) => void;
          target.addEventListener(type, handler, { once: true });
          target.dispatchEvent(selectEvent);
          if (!selectEvent.defaultPrevented) {
            context.onItemSelect();
          }
        })}
      />
    </RovingGroup.Item>
  );
};

MenuItem.displayName = DISPLAY_NAME;
