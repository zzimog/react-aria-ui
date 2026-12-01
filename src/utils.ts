import {
  createElement,
  type ComponentPropsWithRef,
  type ElementType,
} from 'react';

export const slotProps = {
  as: {
    type: 'string | Element',
  },
  asChild: {
    type: 'boolean',
  },
};

export function cn(...classNames: (string | undefined)[]) {
  return classNames.filter(Boolean).join(' ');
}

export function styled<C extends ElementType>(Element: C) {
  return (...clsx: string[]) =>
    (props: ComponentPropsWithRef<C>) => {
      const { className, ...rest } = props;
      return createElement(Element, {
        className: cn(className, ...clsx),
        ...rest,
      });
    };
}
