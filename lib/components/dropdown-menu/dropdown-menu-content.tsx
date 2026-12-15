import { Menu, Native, Popover, type NativeProps } from '@lib/components';
import { composeHandlers } from '@lib/utils';
import { useMergedRef } from '../../hooks/use-merged-ref';
import {
  DROPDOWN_MENU_NAME,
  useDropdownMenuContext,
} from './dropdown-menu-scope';

const DISPLAY_NAME = `${DROPDOWN_MENU_NAME}.Content`;

type DropdownMenuContentProps = NativeProps<'div'> & {
  align?: 'start' | 'end';
  loopFocus?: boolean;
  trapFocus?: boolean;
  onCloseFocus?(event: Event): void;
};

export const DropdownMenuContent = (inProps: DropdownMenuContentProps) => {
  const {
    ref,
    align = 'start',
    loopFocus = true,
    trapFocus = true,
    onCloseFocus,
    onPointerDown,
    onKeyDown,
    ...props
  } = inProps;

  const {
    triggerRef,
    contentRef,
    isKeyboardOpenRef,
    nested,
    open,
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
      trapFocus={trapFocus && open}
      onMountFocus={(event) => {
        if (nested && !isKeyboardOpenRef.current) {
          event.preventDefault();
        }
      }}
      onPointerDownOutside={(event) => {
        const { defaultEvent, branches } = event.detail;
        const target = defaultEvent.target as HTMLElement;
        if (triggerRef.current?.contains(target)) {
          event.preventDefault();
        } else if (!branches.some((b) => b.contains(target))) {
          onCloseAll();
        }
      }}
      onFocusOutside={(event) => {
        const { defaultEvent, branches } = event.detail;
        const target = defaultEvent.target as HTMLElement;
        if (!triggerRef.current?.contains(target)) {
          onOpenChange(false);
          if (!branches.some((b) => b.contains(target))) {
            onCloseAll();
          }
        }
      }}
      onCloseFocus={composeHandlers(onCloseFocus, (event) => {
        if (!event.target) return;
        event.preventDefault();
      })}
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
          onKeyDown={composeHandlers(onKeyDown, (event) => {
            if (!nested) return;
            if (event.key === 'ArrowLeft') {
              onOpenChange(false);
              event.preventDefault();
            }
          })}
        />
      </Menu>
    </Popover.Content>
  );
};

DropdownMenuContent.displayName = DISPLAY_NAME;
