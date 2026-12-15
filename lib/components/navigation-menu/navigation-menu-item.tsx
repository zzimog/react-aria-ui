import { Native, RovingGroup, type NativeProps } from '@lib/components';
import { composeHandlers } from '../../utils/compose-handlers';
import {
  NAVIGATION_MENU_NAME,
  useNavigationMenuMenuContext,
} from './navigation-menu-scope';

const DISPLAY_NAME = `${NAVIGATION_MENU_NAME}.Item`;

type NavigationMenuItemProps = NativeProps<'a'>;

export const NavigationMenuItem = (inProps: NavigationMenuItemProps) => {
  const { onClick, ...props } = inProps;
  const context = useNavigationMenuMenuContext();

  return (
    <RovingGroup.Item asChild>
      <Native.a
        tabIndex={undefined}
        {...props}
        onClick={composeHandlers(onClick, () => {
          context?.onOpenChange(false);
        })}
      />
    </RovingGroup.Item>
  );
};

NavigationMenuItem.displayName = DISPLAY_NAME;
