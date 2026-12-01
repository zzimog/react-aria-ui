import { useId, type FC } from 'react';
import type { NativeProps } from '@lib';

const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

type Heading = (typeof headings)[number];
type Factory = Record<Heading, FC<TitleProps>>;

type HeadingBaseProps = Omit<NativeProps<'h1'>, 'children'>;
type TitleProps = HeadingBaseProps & {
  children: string;
};

function useHtmlId(str: string) {
  const fallback = useId();
  const id = str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!id) return fallback;
  if (/^[0-9]/.test(id)) return `${fallback}-${id}`;

  return id;
}

export const Title = headings.reduce((factory, H) => {
  const Comp = (inProps: TitleProps) => {
    const { children, ...props } = inProps;
    const id = useHtmlId(children);
    const isH1 = H === 'h1';
    return (
      <H id={id} {...props}>
        {isH1 ? children : <a href={`#${id}`}>{children}</a>}
      </H>
    );
  };
  Comp.displayName = `Title.${H}`;

  return {
    ...factory,
    [H]: Comp,
  };
}, {} as Factory);
