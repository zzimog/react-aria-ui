import {
  createElement,
  createContext as createReactContext,
  useContext as useReactContext,
  useRef,
  type PropsWithChildren,
} from 'react';
import { shallowEqual } from './shallow-equal';

export function createContext<T extends object | undefined>(
  name: string,
  defaultContext?: T
) {
  const Context = createReactContext(defaultContext);
  Context.displayName = `${name}.Context`;

  const Provider = (inProps: PropsWithChildren<T>) => {
    const { children, ...props } = inProps;
    const propsRef = useRef(props);
    if (!shallowEqual(propsRef.current, props)) {
      propsRef.current = props;
    }

    const value = propsRef.current as T;
    return createElement(Context.Provider, { value }, children);
  };
  Provider.displayName = Context.displayName;

  function useContext(): T | undefined;
  function useContext(consumer: string): T;
  function useContext(consumer?: string) {
    const context = useReactContext(Context);

    if (context) return context;
    if (defaultContext !== undefined) return defaultContext;
    if (!consumer) return undefined;

    throw new Error(
      `\`${consumer}\` must be used within \`${name}\` component.`
    );
  }

  return [Provider, useContext] as const;
}
