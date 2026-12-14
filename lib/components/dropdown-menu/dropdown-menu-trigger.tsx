import { Menu, Native, Popover, type NativeProps } from '@lib/components';
import { useMergedRef } from '../../hooks/use-merged-ref';
import {
  DROPDOWN_MENU_NAME,
  useDropdownMenuContext,
} from './dropdown-menu-scope';

const DISPLAY_NAME = `${DROPDOWN_MENU_NAME}.Trigger`;

type DropdownMenuTriggerProps = NativeProps<'button'>;

export const DropdownMenuTrigger = (inProps: DropdownMenuTriggerProps) => {
  const { ref, onPointerDown, onKeyDown, ...props } = inProps;

  const {
    triggerRef,
    openTimeoutRef,
    isKeyboardOpenRef,
    nested,
    open,
    onOpenChange,
  } = useDropdownMenuContext(DISPLAY_NAME);

  return (
    <Popover.Trigger
      asChild
      ref={useMergedRef(ref, triggerRef)}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!nested) return;
        if (open) event.preventDefault();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;

        const ARROW_OPEN_KEY = nested ? 'ArrowRight' : 'ArrowDown';
        const OPEN_KEYS = ['Enter', ' ', ARROW_OPEN_KEY];
        if (OPEN_KEYS.includes(event.key)) {
          isKeyboardOpenRef.current = true;
          onOpenChange(true);
          event.preventDefault();
        }
      }}
    >
      {nested ? (
        <Menu.Item
          tabIndex={nested ? -1 : undefined}
          {...props}
          onPointerEnter={(event) => {
            props.onPointerEnter?.(event);
            if (event.defaultPrevented) return;

            openTimeoutRef.current = setTimeout(() => {
              onOpenChange(true);
            }, 100);
          }}
          onPointerLeave={(event) => {
            props.onPointerLeave?.(event);
            clearTimeout(openTimeoutRef.current);
          }}
          onItemSelect={(e) => e.preventDefault()}
        />
      ) : (
        <Native.button {...props} />
      )}
    </Popover.Trigger>
  );
};

DropdownMenuTrigger.displayName = DISPLAY_NAME;
