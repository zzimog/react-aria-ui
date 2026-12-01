import { Native, type NativeProps } from '@lib/components';
import { MENU_NAME, useMenuContext } from './menu-scope';

const DISPLAY_NAME = `${MENU_NAME}.Label`;

type MenuLabelProps = NativeProps<'div'>;

export const MenuLabel = (props: MenuLabelProps) => {
  const { orientation } = useMenuContext(DISPLAY_NAME);
  const isHorizontal = orientation === 'horizontal';
  const Comp = isHorizontal ? Native.span : Native.div;

  return <Comp role="presentation" {...props} />;
};

MenuLabel.displayName = DISPLAY_NAME;
