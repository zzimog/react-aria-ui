import type { MDXComponents, MDXContent } from 'mdx/types';
import { styled } from '../utils';
import { CodeBlock } from './code-block';
import { PropsTable } from './props-table';
import { Title } from './title';

type MdxProps = {
  file: MDXContent;
  components: MDXComponents;
};

export const Mdx = (inProps: MdxProps) => {
  const { file: File, components } = inProps;

  return (
    <File
      components={{
        h1: styled(Title.h1)('text-4xl font-bold mb-2'),
        h2: styled(Title.h2)('text-2xl font-semibold mt-2 mb-4'),
        h3: styled(Title.h3)('text-lg font-semibold my-2'),
        p: styled('p')('mt-2 mb-4 [h1+&]:text-lg'),
        code: styled('code')(
          'px-1',
          'rounded',
          'text-[0.875em]',
          'bg-slate-200'
        ),
        pre({ children }) {
          const code = children.props.children;
          return <CodeBlock code={code} />;
        },
        DemoBox: styled('div')(
          'flex',
          'justify-center',
          'items-center',
          '-mx-4',
          'my-8',
          'py-16',
          'rounded',
          'bg-purple-200'
        ),
        Prop: PropsTable.Row,
        PropsTable,
        ...components,
      }}
    />
  );
};
