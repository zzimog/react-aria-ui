import {
  Native,
  Popover,
  RovingGroup,
  type NativeProps,
} from '@lib/components';
import {
  NAVIGATION_MENU_NAME,
  useNavigationMenuMenuContext,
} from './navigation-menu-scope';

const DISPLAY_NAME = `${NAVIGATION_MENU_NAME}.Trigger`;

type NavigationMenuTriggerProps = NativeProps<'button'>;

export const NavigationMenuTrigger = (inProps: NavigationMenuTriggerProps) => {
  const { onKeyDown, ...props } = inProps;

  const context = useNavigationMenuMenuContext(DISPLAY_NAME);
  const { contentRef, open, onOpenChange } = context;

  return (
    <Popover.Trigger asChild>
      <RovingGroup.Item asChild>
        <Native.button
          tabIndex={undefined}
          {...props}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;

            if (event.key === 'Escape') {
              event.preventDefault();
              onOpenChange(false);
            }

            if (open && event.key === 'ArrowDown') {
              event.preventDefault();
              contentRef.current?.focus();
            }
          }}
        />
      </RovingGroup.Item>
    </Popover.Trigger>
  );
};

NavigationMenuTrigger.displayName = DISPLAY_NAME;
