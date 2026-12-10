import { clamp, match } from '@lib/utils';
import type { Align, Side } from './popper-scope';

/*
const sides: Record<Side, Side> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};
*/

type PlaceContentOptions = {
  anchor: DOMRect;
  content: DOMRect;
  side: Side;
  align: Align;
  gap: number;
  padding: number;
  contain: boolean;
};

export function placeContent({
  anchor,
  content,
  side,
  align,
  gap,
  padding,
  contain,
}: PlaceContentOptions) {
  const { top, left } = getPosition(anchor, content, side, align, gap);

  if (contain) {
    const { innerWidth, innerHeight } = window;
    const maxTop = innerHeight - content.height - padding;
    const maxLeft = innerWidth - content.width - padding;
    return {
      top: clamp(top, padding, maxTop),
      left: clamp(left, padding, maxLeft),
    };
  }

  return { top, left };
}

function getPosition(
  anchor: DOMRect,
  content: DOMRect,
  side: Side,
  align: Align,
  gap = 0
) {
  function otherAxis(
    anchorStart: number,
    anchorSize: number,
    contentSize: number
  ) {
    return match(align, {
      start: anchorStart,
      center: anchorStart + (anchorSize - contentSize) / 2,
      end: anchorStart + anchorSize - contentSize,
    });
  }

  return match(side, {
    top: {
      top: anchor.top - content.height - gap,
      left: otherAxis(anchor.left, anchor.width, content.width),
    },
    bottom: {
      top: anchor.bottom + gap,
      left: otherAxis(anchor.left, anchor.width, content.width),
    },
    left: {
      top: otherAxis(anchor.top, anchor.height, content.height),
      left: anchor.left - content.width - gap,
    },
    right: {
      top: otherAxis(anchor.top, anchor.height, content.height),
      left: anchor.right + gap,
    },
  });
}

/*
function getContainingRect(element: HTMLElement) {
  const { innerWidth, innerHeight } = window;
  const windowRect = new DOMRect(0, 0, innerWidth, innerHeight);
  let block: HTMLElement | null;

  do {
    block = element.parentElement;
  } while (block);

  return block ? block.getBoundingClientRect() : windowRect;
}

function isContainingBlock(element: HTMLElement) {
  const style = getComputedStyle(element);
  return style.position === 'fixed';
}
*/
