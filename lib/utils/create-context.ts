import {
  createContext as _createContext,
  useContext as _useContext,
  createElement,
  useMemo,
  type PropsWithChildren,
} from 'react';

interface UseContextHook<T> {
  (consumer: string): T;
  (consumer: string, options: { optional: true }): T | undefined;
}

export function createContext<T extends object | undefined>(
  name: string,
  defaultContext?: T
) {
  const Context = _createContext(defaultContext);
  Context.displayName = name + '.Context';

  const Provider = (inProps: PropsWithChildren<T>) => {
    const { children, ...props } = inProps;
    const deps = Object.values(props);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const value = useMemo(() => props, deps) as T;
    return createElement(Context, { value, children });
  };
  Provider.displayName = name + '.Provider';

  function useContext(consumer: string, options?: { optional?: boolean }) {
    const { optional = false } = options || {};
    const context = _useContext(Context);

    if (context) return context;
    if (defaultContext !== undefined) return defaultContext;
    if (optional) return undefined;

    throw new Error(
      `\`${consumer}\` must be used within \`${name}\` component.`
    );
  }

  return [Provider, useContext as UseContextHook<T>] as const;
}
