import { Native, type NativeProps } from '@lib/components';
import { MENU_NAME, useMenuContext, type Orientation } from './menu-scope';

const DISPLAY_NAME = `${MENU_NAME}.Separator`;

type MenuSeparatorProps = NativeProps<'div'>;

const orientations: Record<Orientation, Orientation> = {
  horizontal: 'vertical',
  vertical: 'horizontal',
};

export const MenuSeparator = (props: MenuSeparatorProps) => {
  const context = useMenuContext(DISPLAY_NAME);
  const orientation = orientations[context.orientation];

  return (
    <Native.div role="separator" aria-orientation={orientation} {...props} />
  );
};

MenuSeparator.displayName = DISPLAY_NAME;
