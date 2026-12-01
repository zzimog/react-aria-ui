import { Menu, Native, Popover, type NativeProps } from '@lib/components';
import { useMergedRef } from '../../hooks/use-merged-ref';
import {
  DROPDOWN_MENU_NAME,
  useDropdownMenuContext,
} from './dropdown-menu-scope';

const DISPLAY_NAME = `${DROPDOWN_MENU_NAME}.Trigger`;

type DropdownMenuTriggerProps = NativeProps<'button'>;

export const DropdownMenuTrigger = (inProps: DropdownMenuTriggerProps) => {
  const { ref, onPointerOver, onPointerDown, onClick, onKeyDown, ...props } =
    inProps;

  const {
    triggerRef,
    openTimeoutRef,
    isKeyboardOpenRef,
    isNested,
    open,
    onOpenChange,
  } = useDropdownMenuContext(DISPLAY_NAME);

  return (
    <Popover.Trigger
      asChild
      ref={useMergedRef(ref, triggerRef)}
      onPointerOver={(event) => {
        onPointerOver?.(event);
        if (open) event.preventDefault();
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!isNested) return;
        if (open) event.preventDefault();
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!isNested) return;
        if (open) event.preventDefault();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;

        const ARROW_OPEN_KEY = isNested ? 'ArrowRight' : 'ArrowDown';
        const OPEN_KEYS = ['Enter', ' ', ARROW_OPEN_KEY];
        if (OPEN_KEYS.includes(event.key)) {
          isKeyboardOpenRef.current = true;

          if (event.key === ARROW_OPEN_KEY) {
            onOpenChange(true);
            event.preventDefault();
          }
        }
      }}
    >
      {isNested ? (
        <Menu.Item
          tabIndex={isNested ? -1 : undefined}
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
