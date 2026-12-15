import type { ComponentProps } from 'react';
import {
  Native,
  Popover,
  RovingGroup,
  type NativeProps,
} from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import {
  NAVIGATION_MENU_NAME,
  useNavigationMenuMenuContext,
} from './navigation-menu-scope';

const DISPLAY_NAME = `${NAVIGATION_MENU_NAME}.Content`;

type PopoverContentProps = ComponentProps<typeof Popover.Content>;
type NavigationMenuContentProps = NativeProps<'div'> & {
  align?: PopoverContentProps['align'];
};

export const NavigationMenuContent = (inProps: NavigationMenuContentProps) => {
  const { ref, align = 'start', ...props } = inProps;

  const context = useNavigationMenuMenuContext(DISPLAY_NAME);
  const mergedRef = useMergedRef(ref, context.contentRef);

  return (
    <Popover.Content
      asChild
      align={align}
      onMountFocus={(e) => e.preventDefault()}
    >
      <RovingGroup asChild orientation="horizontal">
        <RovingGroup.Group asChild orientation="vertical">
          <Native.div ref={mergedRef} tabIndex={-1} {...props} />
        </RovingGroup.Group>
      </RovingGroup>
    </Popover.Content>
  );
};

NavigationMenuContent.displayName = DISPLAY_NAME;
