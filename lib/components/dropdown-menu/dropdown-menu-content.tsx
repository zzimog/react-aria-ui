import { Menu, Native, Popover, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import {
  DROPDOWN_MENU_NAME,
  useDropdownMenuContext,
} from './dropdown-menu-scope';

const DISPLAY_NAME = `${DROPDOWN_MENU_NAME}.Content`;

type DropdownMenuContentProps = NativeProps<'div'> & {
  align?: 'start' | 'end';
  loopFocus?: boolean;
};

export const DropdownMenuContent = (inProps: DropdownMenuContentProps) => {
  const {
    ref,
    align = 'start',
    loopFocus = true,
    onPointerDown,
    onKeyDown,
    ...props
  } = inProps;

  const {
    triggerRef,
    contentRef,
    isKeyboardOpenRef,
    nested,
    onOpenChange,
    onCloseAll,
  } = useDropdownMenuContext(DISPLAY_NAME);

  return (
    <Popover.Content
      asChild
      side={nested ? 'right' : 'bottom'}
      align={align}
      gap={nested ? -4 : 8}
      contain={false}
      loopFocus={loopFocus}
      onMountFocus={(event) => {
        if (nested && !isKeyboardOpenRef.current) {
          event.preventDefault();
        }
      }}
      onPointerDownOutside={({ detail }) => {
        const branches = Array.from(detail.branches);
        const target = detail.defaultEvent.target as HTMLElement;
        if (!branches.some((b) => b.contains(target))) {
          onCloseAll();
        }
      }}
      onFocusOutside={({ detail }) => {
        const target = detail.defaultEvent.target as HTMLElement;
        const isTrigger = triggerRef.current?.contains(target);
        if (!isTrigger) {
          onOpenChange(false);

          const branches = Array.from(detail.branches);
          if (!branches.some((b) => b.contains(target))) {
            onCloseAll();
          }
        }
      }}
    >
      <Menu
        asChild
        onItemSelect={() => onCloseAll()}
        onEntryFocus={(event) => {
          if (!isKeyboardOpenRef.current) {
            event.preventDefault();
          }
        }}
      >
        <Native.div
          ref={useMergedRef(ref, contentRef)}
          {...props}
          onPointerDown={(event) => {
            onPointerDown?.(event);
            event.preventDefault();
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (nested && event.key === 'ArrowLeft') {
              event.preventDefault();
              onOpenChange(false);

              const trigger = triggerRef.current;
              setTimeout(() => trigger?.focus());
            }
          }}
        />
      </Menu>
    </Popover.Content>
  );
};

DropdownMenuContent.displayName = DISPLAY_NAME;
