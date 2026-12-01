import { styled } from '../utils';

const Wrapper = styled('div')(
  'mt-4',
  'mb-12',
  '-mx-4',
  'rounded',
  'border',
  'border-border',
  'overflow-auto'
);

const cellClsx = 'w-1/3 p-2 first:pl-4 last:pr-4';

const Table = styled('table')('w-full');
const Head = styled('thead')('border-b border-border');
const Body = styled('tbody')('text-sm font-mono');
const Header = styled('th')('font-semibold text-left', cellClsx);
const Cell = styled('td')(cellClsx);
const Row = styled('tr')('not-first:border-t not-last:border-b border-border');

type PropTableProps = {
  props: {
    [key: string]: {
      type: string;
      default?: string;
    };
  };
};

export const PropsTable = ({ props }: PropTableProps) => {
  const entries = Object.entries(props);
  return (
    entries.length > 0 && (
      <Wrapper>
        <Table>
          <Head>
            <Row>
              <Header>Prop</Header>
              <Header>Type</Header>
              <Header>Default</Header>
            </Row>
          </Head>
          <Body>
            {entries.map(([name, prop]) => {
              const isUndefined = !prop.default || prop.default === 'undefined';
              const defaultValue = isUndefined ? '—' : prop.default;
              return (
                <Row key={name}>
                  <Cell>{name}</Cell>
                  <Cell>{prop.type}</Cell>
                  <Cell>{defaultValue}</Cell>
                </Row>
              );
            })}
          </Body>
        </Table>
      </Wrapper>
    )
  );
};
