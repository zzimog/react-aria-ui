import { clamp } from '@lib/utils';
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
    switch (align) {
      case 'start':
        return anchorStart;
      case 'center':
        return anchorStart + (anchorSize - contentSize) / 2;
      case 'end':
        return anchorStart + anchorSize - contentSize;
    }
  }

  switch (side) {
    case 'top':
      return {
        top: anchor.top - content.height - gap,
        left: otherAxis(anchor.left, anchor.width, content.width),
      };
    case 'bottom':
      return {
        top: anchor.bottom + gap,
        left: otherAxis(anchor.left, anchor.width, content.width),
      };
    case 'left':
      return {
        top: otherAxis(anchor.top, anchor.height, content.height),
        left: anchor.left - content.width - gap,
      };
    case 'right':
      return {
        top: otherAxis(anchor.top, anchor.height, content.height),
        left: anchor.right + gap,
      };
  }
}
