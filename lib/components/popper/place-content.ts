import { clamp, match } from '@lib/utils';
import { getContainingBlock } from './get-containing-block';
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
  content: HTMLElement;
  anchor: DOMRect;
  side: Side;
  align: Align;
  gap: number;
  padding: number;
  contain: boolean;
};

export function placeContent({
  content,
  anchor,
  side,
  align,
  gap,
  padding,
  contain,
}: PlaceContentOptions) {
  const contentRect = content.getBoundingClientRect();
  const pos = getPosition(contentRect, anchor, side, align, gap);

  const cb = getContainingBlock(content);
  const cbRect = cb?.getBoundingClientRect() || new DOMRect();

  const top = pos.top - cbRect.top;
  const left = pos.left - cbRect.left;

  if (contain) {
    const { innerWidth, innerHeight } = window;
    const maxTop = innerHeight - contentRect.height - padding;
    const maxLeft = innerWidth - contentRect.width - padding;
    return {
      top: clamp(top, padding, maxTop),
      left: clamp(left, padding, maxLeft),
    };
  }

  return { top, left };
}

function getPosition(
  content: DOMRect,
  anchor: DOMRect,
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
