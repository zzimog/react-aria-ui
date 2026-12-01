import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ComponentPropsWithRef,
  type ElementType,
  type JSX,
  type Ref,
} from 'react';
import { useMergedRef } from '@lib/hooks';
import { mergeProps } from './merge-props';
import { tags } from './tags';

type PropsWithRef = { ref: Ref<HTMLElement> };

type HTMLProps<T extends ElementType> = Omit<ComponentPropsWithRef<T>, 'as'>;

export type NativeProps<T extends ElementType> = HTMLProps<T> & {
  as?: ElementType;
  asChild?: boolean;
};

function createNativeElement<T extends ElementType>(tag: T) {
  const Native = <E extends ElementType = T>(inProps: NativeProps<E>) => {
    const { asChild, ...props } = inProps;
    if (asChild) {
      const { ref, children, ...parentProps } = props;

      if (isValidElement(children)) {
        const child = Children.only(children);
        const childProps = child.props as PropsWithRef;
        const mergedProps = mergeProps(parentProps, childProps);

        if (children.type !== Fragment) {
          mergedProps.ref = ref
            ? // eslint-disable-next-line react-hooks/rules-of-hooks
              useMergedRef(ref, childProps.ref)
            : childProps.ref;
        }

        return cloneElement(child, mergedProps);
      }

      throw new Error('`asChild` attribute requires a single child element');
    }

    const { as, ...rest } = props;
    const Comp: ElementType = as || tag;
    return <Comp {...rest} />;
  };

  Native.displayName = `Native.${tag}`;
  return Native;
}

type NativeFactory = {
  [Tag in (typeof tags)[number]]: <T extends ElementType = Tag>(
    props: NativeProps<T>
  ) => JSX.Element;
};

export const Native = tags.reduce(
  (tags, tag) => ({
    ...tags,
    [tag]: createNativeElement(tag),
  }),
  {} as NativeFactory
);
