import { useCallback, useState } from 'react';

type UnionToIntersection<T> = (
  T extends unknown ? (x: T) => unknown : never
) extends (x: infer R) => unknown
  ? R
  : never;

const machine = {
  mounted: {
    WAIT_ANIMATION: 'unmounting',
    UNMOUNT: 'unmounted',
  },
  unmounting: {
    MOUNT: 'mounted',
    ANIMATION_END: 'unmounted',
  },
  unmounted: {
    MOUNT: 'mounted',
  },
};

type Machine = typeof machine;
type State = keyof Machine;
type Event = keyof UnionToIntersection<Machine[State]>;

export function usePresenceState(init: State) {
  const [state, setState] = useState(init);

  return [
    state,
    useCallback((signal: Event) => {
      setState((prev) => {
        const prevState = machine[prev] as Record<Event, State>;
        return prevState[signal] ?? prev;
      });
    }, []),
  ] as const;
}
