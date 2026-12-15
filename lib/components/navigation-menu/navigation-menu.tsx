import type { ComponentProps } from 'react';
import { Native, RovingGroup, type NativeProps } from '@lib/components';
import { NavigationMenuContent } from './navigation-menu-content';
import { NavigationMenuItem } from './navigation-menu-item';
import { NavigationMenuMenu } from './navigation-menu-menu';
import { NAVIGATION_MENU_NAME } from './navigation-menu-scope';
import { NavigationMenuTrigger } from './navigation-menu-trigger';

type RovingGroupProps = ComponentProps<typeof RovingGroup>;
type NavigationMenuProps = NativeProps<'nav'> & {
  dir?: RovingGroupProps['dir'];
};

export const NavigationMenu = (inProps: NavigationMenuProps) => {
  const { ...props } = inProps;

  return (
    <RovingGroup dir={props.dir} orientation="horizontal">
      <RovingGroup.Group asChild orientation="vertical">
        <Native.nav {...props} />
      </RovingGroup.Group>
    </RovingGroup>
  );
};

NavigationMenu.displayName = NAVIGATION_MENU_NAME;
NavigationMenu.Item = NavigationMenuItem;
NavigationMenu.Menu = NavigationMenuMenu;
NavigationMenu.Trigger = NavigationMenuTrigger;
NavigationMenu.Content = NavigationMenuContent;
