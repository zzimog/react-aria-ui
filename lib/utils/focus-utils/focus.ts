/**
 * Focuses the given element without scrolling the page, optionally
 * selecting its contents if it is a text input.
 *
 * @param element - The element to focus.
 *
 * @param options.select - When `true`, selects the element's text content
 * after focusing it. Only applies if the element was not already the
 * active element. Defaults to `false`.
 *
 * @returns `true` if the element is the active element after the focus
 * attempt, `false` if it is missing, not focusable, or did not receive focus.
 */
export function focus(element?: HTMLElement | null, { select = false } = {}) {
  if (element && element.focus && typeof element.focus === 'function') {
    const ownerDocument = element.ownerDocument ?? document;
    const prevActiveElement = ownerDocument.activeElement;
    element.focus({ preventScroll: true });

    if (element !== prevActiveElement && select) {
      try {
        (element as HTMLInputElement).select();
      } catch {
        /**
         * `select()` only exists on input and textarea elements. Calling it on
         * any other element throws, so we silently ignore the error since
         * the element has already received focus at this point.
         */
      }
    }

    return ownerDocument.activeElement === element;
  }

  return false;
}
