import { useRef, useState, type PropsWithChildren } from 'react';
import { Popover } from '@lib/components';
import {
  NAVIGATION_MENU_MENU_NAME,
  NavigationMenuMenuContext,
} from './navigation-menu-scope';

const DISPLAY_NAME = NAVIGATION_MENU_MENU_NAME;

type NavigationMenuMenuProps = PropsWithChildren;

export const NavigationMenuMenu = ({ children }: NavigationMenuMenuProps) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLElement>(null);

  return (
    <NavigationMenuMenuContext
      contentRef={contentRef}
      open={open}
      onOpenChange={setOpen}
    >
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </NavigationMenuMenuContext>
  );
};

NavigationMenuMenu.displayName = DISPLAY_NAME;
