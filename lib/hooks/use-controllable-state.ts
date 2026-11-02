import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { useCallbackRef } from './use-callback-ref';

type ControllableStateParams<T> = {
  prop?: T;
  defaultProp: T;
  onChange?(value?: T): void;
};

type SetState<T> = Dispatch<SetStateAction<T>>;

/**
 * Manages state that can be either controlled (via `prop`) or uncontrolled
 * (via `defaultProp`), so a component works with or without a parent owning its state.
 *
 * - Controlled: the returned value is `prop`; calling the setter only invokes `onChange`.
 * - Uncontrolled: the value lives in internal state; `onChange` fires after it changes.
 *
 * @param params.prop - Controlled value. `undefined` means uncontrolled.
 * @param params.defaultProp - Initial value for uncontrolled mode.
 * @param params.onChange - Callback invoked with the new value on change.
 * @returns A `[value, setValue]` tuple. `setValue` accepts a value or an updater function.
 */
export function useControllableState<T>({
  prop,
  defaultProp,
  onChange,
}: ControllableStateParams<T>): [T, SetState<T>] {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : uncontrolledValue;

  const handleChange = useCallbackRef(onChange);

  const prevValueRef = useRef(uncontrolledValue);
  useEffect(() => {
    if (prevValueRef.current !== uncontrolledValue) {
      handleChange(uncontrolledValue);
      prevValueRef.current = uncontrolledValue;
    }
  }, [uncontrolledValue, handleChange]);

  const setValue = useCallback<SetState<T>>(
    (next) => {
      if (isControlled) {
        const isFunction = (v: unknown) => typeof v === 'function';
        const nextValue = isFunction(next) ? next(prop) : next;
        if (!Object.is(prop, nextValue)) {
          handleChange(nextValue);
        }
      } else {
        setUncontrolledValue(next);
      }
    },
    [prop, isControlled, handleChange]
  );

  return [value, setValue] as const;
}
