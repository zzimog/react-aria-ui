/**
 * Collects all focusable elements inside the given container, in DOM order.
 * This is a lightweight heuristic and does not check computed styles such
 * as `display: none` or `visibility: hidden`.
 *
 * @param container - The root element to search within.
 *
 * @returns An array of focusable elements, in DOM order.
 */
export function getFocusableElements(container: HTMLElement) {
  const nodes: HTMLElement[] = [];
  const document = container.ownerDocument;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (node: Element) => {
      const isHiddenInput =
        node.tagName === 'INPUT' &&
        (node as HTMLInputElement).type === 'hidden';

      if (
        (node as HTMLInputElement).disabled ||
        (node as HTMLElement).hidden ||
        isHiddenInput
      ) {
        return NodeFilter.FILTER_REJECT;
      }

      return (node as HTMLElement).tabIndex >= 0
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    },
  });

  while (walker.nextNode()) {
    nodes.push(walker.currentNode as HTMLElement);
  }

  return nodes;
}
