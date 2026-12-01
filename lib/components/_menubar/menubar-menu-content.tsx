import { useRef } from 'react';
import { DropdownMenu, type NativeProps } from '@lib/components';
import { composeHandlers } from '@lib/utils';
import {
  MENUBAR_MENU_NAME,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_MENU_NAME}.Content`;

type MenubarMenuContentProps = NativeProps<'div'>;

export const MenubarMenuContent = (inProps: MenubarMenuContentProps) => {
  const { onKeyDown, ...props } = inProps;

  const context = useMenubarContext(DISPLAY_NAME);
  const { triggerRef, isNested, onClose } = useMenubarMenuContext(DISPLAY_NAME);

  const focusCloseRef = useRef(false);

  return (
    <DropdownMenu.Content
      side={isNested ? 'right' : 'bottom'}
      gap={isNested ? -8 : 8}
      trapFocus={false}
      {...props}
      onFocusOutside={(event) => {
        const { defaultEvent } = event.detail;
        const target = defaultEvent.target as HTMLElement;
        if (!triggerRef.current?.contains(target)) {
          focusCloseRef.current = true;
          onClose();
        }
      }}
      onCloseFocus={(event) => {
        if (focusCloseRef.current) {
          event.preventDefault();
          focusCloseRef.current = false;
        }
      }}
      onKeyDown={composeHandlers(onKeyDown, (event) => {
        if (event.key === 'ArrowLeft') {
          onClose();
          event.preventDefault();
        }
      })}
    />
  );
};

MenubarMenuContent.displayName = DISPLAY_NAME;
