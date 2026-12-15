import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { FocusGuards, Native, type NativeProps } from '@lib/components';
import { useCallbackRef, useMergedRef } from '@lib/hooks';
import {
  composeHandlers,
  createBranch,
  focus,
  focusFirst,
  getFocusableEdges,
  getFocusableElements,
} from '@lib/utils';
import { FocusStack } from './focus-stack';

const DISPLAY_NAME = 'FocusTrap';
const MOUNT_EVENT = `${DISPLAY_NAME}.onMountFocus`;
const UNMOUNT_EVENT = `${DISPLAY_NAME}.onUnmountFocus`;

const [FocusTrapBranch, useFocusTrapBranch] = createBranch(DISPLAY_NAME);

type FocusTrapProps = NativeProps<'div'> & {
  loop?: boolean;
  trap?: boolean;
  onMountFocus?(event: Event): void;
  onUnmountFocus?(event: Event): void;
};

export const FocusTrap = (inProps: FocusTrapProps) => {
  const { ref, loop, trap, onMountFocus, onUnmountFocus, onKeyDown, ...props } =
    inProps;

  const [node, setNode] = useState<HTMLElement | null>(null);
  const [api] = useState(() => ({
    disabled: false,
    disable() {
      this.disabled = true;
    },
    enable() {
      this.disabled = false;
    },
  }));

  const [branchRef, branchesRef] = useFocusTrapBranch();

  const targetInBranch = useCallback(
    (target?: HTMLElement | null) => {
      if (!target) return false;
      const branches = Array.from(branchesRef.current);
      return Boolean(branches.some((b) => b.contains(target)));
    },
    [branchesRef]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!loop && !trap) return;
      if (api.disabled) return;

      const isMetaKey = event.altKey || event.ctrlKey || event.metaKey;
      const isTabKey = event.key === 'Tab' && !isMetaKey;
      const activeElement = document.activeElement as HTMLElement | null;
      if (isTabKey && activeElement) {
        const root = event.currentTarget as HTMLElement;
        const [first, last] = getFocusableEdges(root);

        if (!first || !last) {
          if (root === activeElement) event.preventDefault();
        } else {
          const isBackTab = event.shiftKey;
          if (activeElement === first && isBackTab) {
            event.preventDefault();
            if (loop) focus(last, { select: true });
          } else if (activeElement === last && !isBackTab) {
            event.preventDefault();
            if (loop) focus(first, { select: true });
          }
        }
      }
    },
    [loop, trap, api.disabled]
  );

  const lastActiveElementRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!trap || api.disabled) return;

    function handleFocusIn(event: FocusEvent) {
      if (!node) return;
      const target = event.target as HTMLElement | null;
      if (targetInBranch(target)) {
        lastActiveElementRef.current = target;
      } else {
        focus(lastActiveElementRef.current, { select: true });
      }
    }

    function handleFocusOut(event: FocusEvent) {
      const relatedTarget = event.relatedTarget as HTMLElement | null;
      if (relatedTarget === null) return;
      if (!targetInBranch(relatedTarget)) {
        focus(lastActiveElementRef.current, { select: true });
      }
    }

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, [node, trap, api, targetInBranch]);

  const handleMountFocus = useCallbackRef(onMountFocus);
  const handleUnmountFocus = useCallbackRef(onUnmountFocus);
  useEffect(() => {
    if (!node) return;
    FocusStack.add(api);

    const prevActiveElement = document.activeElement as HTMLElement | null;
    let shouldRestoreFocus = false;

    if (!node.contains(prevActiveElement)) {
      if (!eventPrevented(node, MOUNT_EVENT, handleMountFocus)) {
        const elements = getFocusableElements(node);
        const candidates = elements.filter((e) => e.tagName !== 'A');
        focusFirst(candidates, { select: true });
        if (document.activeElement === prevActiveElement) {
          focus(node);
        }

        if (document.activeElement !== prevActiveElement) {
          shouldRestoreFocus = true;
        }
      }
    }

    return () => {
      if (shouldRestoreFocus) {
        /**
         * Restore focus if it has been stolen on mount.
         */
        if (!eventPrevented(node, UNMOUNT_EVENT, handleUnmountFocus)) {
          const { body } = node.ownerDocument;
          focus(prevActiveElement ?? body, { select: true });
        }
      }

      FocusStack.remove(api);
    };
  }, [node, trap, api, handleMountFocus, handleUnmountFocus]);

  return (
    <FocusTrapBranch value={branchesRef}>
      <FocusGuards>
        <Native.div
          ref={useMergedRef(ref, branchRef, setNode)}
          tabIndex={-1}
          {...props}
          onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
        />
      </FocusGuards>
    </FocusTrapBranch>
  );
};

FocusTrap.displayName = 'FocusTrap';

function eventPrevented(
  node: HTMLElement,
  name: string,
  callback: (e: Event) => void
) {
  const options = { bubbles: false, cancelable: true };
  const event = new CustomEvent(name, options);
  node.addEventListener(name, callback, { once: true });
  node.dispatchEvent(event);
  return event.defaultPrevented;
}
