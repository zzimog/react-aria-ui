import { Fragment, type ComponentProps, type JSX, type ReactNode } from 'react';
import { styled } from '../utils';
import { CodeBlock } from './code-block';
import { PropsTable } from './props-table';
import { Title } from './title';

const H1 = styled(Title.h1)('text-4xl font-bold mb-2');
const H2 = styled(Title.h2)('text-2xl font-semibold mt-2 mb-4');
const H3 = styled(Title.h3)('text-lg font-semibold my-2');
const P = styled('p')('mt-2 mb-4 [h1+&]:text-lg');

const DemoBox = styled('div')(
  'flex',
  'justify-center',
  'items-center',
  '-mx-4',
  'my-8',
  'py-16',
  'rounded',
  'bg-purple-200'
);

const Code = styled('code')(
  'px-1',
  'rounded',
  'text-[0.875em]',
  'bg-slate-200'
);

type Props = ComponentProps<typeof PropsTable>['props'];

type Component = {
  description: ReactNode;
  renders?: string;
  props: Props;
};

type DocPageProps = {
  title: string;
  description: ReactNode;
  element: JSX.Element;
  anathomy: string;
  apis: Record<string, Component>;
};

export const DocPage = (inProps: DocPageProps) => {
  const { title, description, element, anathomy, apis } = inProps;
  return (
    <section className="p-10">
      <H1>{title}</H1>
      <P>{description}</P>
      <DemoBox>{element}</DemoBox>

      <H2>Anathomy</H2>
      <P>The component parts and structure.</P>
      <CodeBlock code={anathomy} />

      <H2>Elements</H2>
      {Object.entries(apis).map(([name, component]) => {
        const renders = (
          <>
            {' '}
            Renders a <Code>{`<${component.renders}>`}</Code> element.
          </>
        );

        return (
          <Fragment key={name}>
            <H3>{name}</H3>
            <P>
              {component.description}
              {component.renders && renders}
            </P>
            <PropsTable props={component.props} />
          </Fragment>
        );
      })}
    </section>
  );
};
