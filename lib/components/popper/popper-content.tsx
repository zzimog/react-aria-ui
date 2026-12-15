import { useEffect, useRef, useState } from 'react';
import { Native, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { placeContent } from './place-content';
import {
  POPPER_NAME,
  usePopperContext,
  type Align,
  type Side,
} from './popper-scope';

const DISPLAY_NAME = `${POPPER_NAME}.Content`;

type PopperContentProps = NativeProps<'div'> & {
  side?: Side;
  align?: Align;
  gap?: number;
  padding?: number;
  contain?: boolean;
};

export const PopperContent = (inProps: PopperContentProps) => {
  const {
    ref,
    side: sideProp = 'bottom',
    align: alignProp = 'center',
    gap = 8,
    padding = 8,
    contain = false,
    style,
    ...props
  } = inProps;

  const [side /*, setSide*/] = useState(sideProp);
  const [align /*, setAlign*/] = useState(alignProp);
  const [isPlaced, setIsPlaced] = useState(false);

  const nodeRef = useRef<HTMLElement>(null);
  const prevAnchorRectRef = useRef<DOMRect>(null);

  const { anchor } = usePopperContext(DISPLAY_NAME);

  useEffect(() => {
    let rAf: number;

    (function loop() {
      const node = nodeRef.current;
      if (node && anchor) {
        const anchorRect = anchor.getBoundingClientRect();
        const prevAnchorRect = prevAnchorRectRef.current;
        if (!prevAnchorRect || !rectEqual(prevAnchorRect, anchorRect)) {
          const { top, left } = placeContent({
            content: node,
            anchor: anchorRect,
            side,
            align,
            gap,
            padding,
            contain,
          });

          const { innerWidth, innerHeight } = window;
          const availableWidth = Math.round(innerWidth - left - padding);
          const availableHeight = Math.round(innerHeight - top - padding);

          const styles = node.style;
          styles.translate = `${Math.round(left)}px ${Math.round(top)}px`;
          styles.setProperty('--anchor-width', `${anchorRect.width}px`);
          styles.setProperty('--anchor-height', `${anchorRect.height}px`);
          styles.setProperty('--available-width', `${availableWidth}px`);
          styles.setProperty('--available-height', `${availableHeight}px`);

          setIsPlaced(true);
        }

        prevAnchorRectRef.current = anchorRect;
      }

      rAf = requestAnimationFrame(loop);
    })();

    return () => {
      prevAnchorRectRef.current = null;
      cancelAnimationFrame(rAf);
    };
  }, [anchor, side, align, padding, gap, contain]);

  return (
    <Native.div
      ref={useMergedRef(ref, nodeRef)}
      data-side={side}
      data-align={align}
      {...props}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        ...style,
        opacity: isPlaced ? style?.opacity : 0,
        pointerEvents: isPlaced ? style?.pointerEvents : 'none',
      }}
    />
  );
};

PopperContent.displayName = DISPLAY_NAME;

function rectEqual(r1: DOMRect, r2: DOMRect) {
  return (
    r1.x === r2.x &&
    r1.y === r2.y &&
    r1.width === r2.width &&
    r1.height === r2.height
  );
}
