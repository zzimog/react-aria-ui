import { useCallback, useRef, useState } from 'react';

export function useVirtualAnchor(rect: DOMRect) {
  const rectRef = useRef(rect);
  const [anchor] = useState(() => ({
    getBoundingClientRect() {
      return rectRef.current;
    },
  }));

  return [
    anchor,
    useCallback((newRect: DOMRect) => {
      rectRef.current = newRect;
    }, []),
  ] as const;
}
