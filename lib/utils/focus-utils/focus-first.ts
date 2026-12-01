import { focus } from './focus';

/**
 * Attempts to focus each element in the list, in order, until one of them
 * successfully receives focus.
 *
 * @param elements - The candidate elements, in priority order.
 *
 * @param options.select - When `true`, selects the text content of the
 * element that receives focus. Defaults to `false`.
 *
 * @returns `true` if one of the elements received focus, `false` if none
 * of them could be focused.
 */
export function focusFirst(elements: HTMLElement[], { select = false } = {}) {
  for (const element of elements) {
    focus(element, { select });

    if (element === document.activeElement) {
      return true;
    }
  }

  return false;
}
