import { DropdownMenu, Native, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { composeHandlers } from '@lib/utils';
import { MenubarItem } from './menubar-item';
import { MENUBAR_MENU_NAME, useMenubarMenuContext } from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_MENU_NAME}.Trigger`;

type MenubarMenuTriggerProps = NativeProps<'button'>;

export const MenubarMenuTrigger = (inProps: MenubarMenuTriggerProps) => {
  const { ref, onPointerOver, onKeyDown, ...props } = inProps;

  const context = useMenubarMenuContext(DISPLAY_NAME);
  const { triggerRef, isNested, open, onOpenChange } = context;

  return (
    <DropdownMenu.Trigger asChild>
      <MenubarItem asChild>
        <Native.button
          ref={useMergedRef(ref, triggerRef)}
          {...props}
          onPointerOver={(event) => {
            onPointerOver?.(event);
            if (open) event.preventDefault();
          }}
          onKeyDown={composeHandlers(onKeyDown, (event) => {
            const openKey = isNested ? 'ArrowRight' : 'ArrowDown';
            if (event.key === openKey) {
              onOpenChange(true);
            }
          })}
        />
      </MenubarItem>
    </DropdownMenu.Trigger>
  );
};

MenubarMenuTrigger.displayName = DISPLAY_NAME;
