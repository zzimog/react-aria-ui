import type { ComponentPropsWithoutRef } from 'react';
import { RovingGroup } from '@lib/components';
import {
  MENU_GROUP_NAME,
  MenuGroupContext,
  useMenuContext,
} from './menu-scope';

type RovingGroupGroupProps = ComponentPropsWithoutRef<typeof RovingGroup.Group>;
type MenuGroupProps = RovingGroupGroupProps;

export const MenuGroup = (inProps: MenuGroupProps) => {
  const { disabled = false, ...props } = inProps;

  const context = useMenuContext(MENU_GROUP_NAME);
  const isDisabled = disabled || context.disabled;

  return (
    <MenuGroupContext disabled={isDisabled}>
      <RovingGroup.Group disabled={isDisabled} {...props} />
    </MenuGroupContext>
  );
};

MenuGroup.displayName = MENU_GROUP_NAME;
