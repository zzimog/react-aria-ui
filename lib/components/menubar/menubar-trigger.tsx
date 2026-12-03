import { DropdownMenu, RovingGroup, type NativeProps } from '@lib/components';
import { composeHandlers } from '@lib/utils';
import {
  MENUBAR_NAME,
  MenubarCollectionItem,
  useMenubarContentContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.Trigger`;

type DropdownMenuTriggerProps = NativeProps<typeof DropdownMenu.Trigger>;
type MenubarTriggerProps = DropdownMenuTriggerProps;

export const MenubarTrigger = (inProps: MenubarTriggerProps) => {
  const { onPointerEnter, onPointerOver, onFocus, ...props } = inProps;

  const context = useMenubarContext(DISPLAY_NAME);
  const menuContext = useMenubarMenuContext(DISPLAY_NAME);
  const contentContext = useMenubarContentContext();

  const isSubTrigger = Boolean(contentContext);
  const value = menuContext.value;
  const disabled = props.disabled || false;

  return isSubTrigger ? (
    <DropdownMenu.Trigger {...props} />
  ) : (
    <MenubarCollectionItem value={value} disabled={disabled}>
      <RovingGroup.Item asChild disabled={disabled}>
        <DropdownMenu.Trigger
          {...props}
          onPointerEnter={composeHandlers(onPointerEnter, () => {
            if (!context.value) return;
            /**
             * @todo Handle clearTimeout.
             */
            setTimeout(() => menuContext.onOpenChange(true));
          })}
          onPointerOver={(event) => {
            onPointerOver?.(event);
            event.preventDefault();
          }}
          onFocus={(event) => {
            onFocus?.(event);
            if (event.defaultPrevented) return;

            const { isKeyboardFocusRef } = context;
            if (isKeyboardFocusRef.current) {
              isKeyboardFocusRef.current = false;

              /**
               * @todo Handle clearTimeout.
               */
              setTimeout(() => menuContext.onOpenChange(true));
            }
          }}
        />
      </RovingGroup.Item>
    </MenubarCollectionItem>
  );
};

MenubarTrigger.displayName = DISPLAY_NAME;
