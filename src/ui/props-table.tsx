import type { PropsWithChildren } from 'react';
import { cn, styled } from '../utils';

const clsx = {
  wrapper: cn(
    'mt-4',
    'mb-12',
    '-mx-4',
    'rounded',
    'border',
    'border-border',
    'overflow-auto'
  ),
  table: 'w-full',
  head: 'border-b border-border',
  body: 'text-sm font-mono',
  row: 'not-first:border-t not-last:border-b border-border',
  cell: 'w-1/3 p-2 first:pl-4 last:pr-4',
  hcell: 'font-semibold text-left',
};

const HCell = styled('th')(clsx.cell, clsx.hcell);
const Cell = styled('td')(clsx.cell);

type PropsTableProps = PropsWithChildren<{
  slot?: boolean;
}>;

export const PropsTable = ({ slot, children }: PropsTableProps) => (
  <div className={clsx.wrapper}>
    <table className={clsx.table}>
      <thead className={clsx.head}>
        <tr className={clsx.row}>
          <HCell>Prop</HCell>
          <HCell>Type</HCell>
          <HCell>Default</HCell>
        </tr>
      </thead>
      <tbody className={clsx.body}>
        {slot && (
          <>
            <PropsTableRow name="as" />
            <PropsTableRow name="asChild" type="boolean" />
          </>
        )}
        {children}
      </tbody>
    </table>
  </div>
);

type PropsTableRowProps = {
  name: string;
  type?: string;
  default?: string;
};

const PropsTableRow = (props: PropsTableRowProps) => (
  <tr className={clsx.row}>
    <Cell>{props.name}</Cell>
    <Cell>{props.type || 'string'}</Cell>
    <Cell>{props.default || '—'}</Cell>
  </tr>
);

PropsTable.Row = PropsTableRow;
