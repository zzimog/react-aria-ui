import type { ComponentProps } from 'react';
import type { RovingGroup } from '@lib/components';
import { createContext } from '@lib/utils';

type RovingGroupProps = ComponentProps<typeof RovingGroup>;
type Orientation = NonNullable<RovingGroupProps['orientation']>;

const MENU_NAME = 'Menu';
const MENU_GROUP_NAME = `${MENU_NAME}.Group`;

/**
 * Root context
 */
type MenuContextValue = {
  orientation: Orientation;
  disabled: boolean;
  onItemSelect(): void;
};

const [MenuContext, useMenuContext] =
  createContext<MenuContextValue>(MENU_NAME);

/**
 * Group context
 */
type MenuGroupContextValue = {
  disabled: boolean;
};

const [MenuGroupContext, useMenuGroupContext] =
  createContext<MenuGroupContextValue>(MENU_GROUP_NAME);

export {
  type Orientation,
  MENU_NAME,
  MENU_GROUP_NAME,
  MenuContext,
  MenuGroupContext,
  useMenuContext,
  useMenuGroupContext,
};
