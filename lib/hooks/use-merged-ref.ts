import { useCallback, useRef, type Ref, type RefCallback } from 'react';

type MaybeRef<T> = Ref<T> | undefined;

export function useMergedRef<T>(...refs: MaybeRef<T>[]): RefCallback<T> {
  const refsRef = useRef<typeof refs>(null);
  if (refsRef.current === null) {
    refsRef.current = refs;
  }

  return useCallback((value: T | null) => {
    const refs = refsRef.current;
    const cleanups = refs?.map((ref) => {
      const cleanup = setRef(ref, value);
      const hasCleanup = typeof cleanup === 'function';
      return hasCleanup ? cleanup : () => setRef(ref, null);
    });

    if (cleanups && cleanups.length > 0) {
      return () => {
        for (const cleanup of cleanups) {
          cleanup();
        }
      };
    }
  }, []);
}

function setRef<T>(ref: MaybeRef<T>, value: T) {
  if (typeof ref === 'function') {
    return ref(value);
  } else if (ref) {
    ref.current = value;
  }
}
