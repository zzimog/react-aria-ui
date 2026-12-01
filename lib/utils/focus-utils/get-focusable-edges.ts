import { getFocusableElements } from './get-focusable-elements';

/**
 * Returns the first and last focusable elements inside the given container.
 *
 * @param container - The root element to search within.
 *
 * @returns A `[first, last]` tuple of focusable elements, in DOM order.
 * Both values are `undefined` if the container has no focusable elements,
 * and `last` is `undefined` if it has only one.
 */
export function getFocusableEdges(
  container: HTMLElement
): readonly [HTMLElement | undefined, HTMLElement | undefined] {
  const [first, ...others] = getFocusableElements(container);
  const [last] = others.reverse();
  return [first, last];
}
