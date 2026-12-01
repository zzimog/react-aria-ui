import { Popover } from '@lib';
import { ChevronDown, Hash } from 'lucide-react';
import { Link } from 'react-router';
import { clsxPreset } from '../clsx';
import { styled } from '../utils';

const clsxLink = 'inline-flex items-center font-semibold hover:underline';

const A = styled(Link)(clsxLink);
const Trigger = styled(Popover.Trigger)(
  clsxLink,
  'outline-0',
  'focus:underline'
);

const Arrow = styled(ChevronDown)('mt-1 size-4');
const Content = styled(Popover.Content)(
  'grid',
  'gap-2',
  'p-2',
  '-ml-2',
  'rounded',
  'shadow',
  'bg-white',
  ...clsxPreset.presence
);

export const MainMenu = () => (
  <div className="flex items-center gap-4 py-16">
    <A aria-label="Home" to="/">
      <Hash />
    </A>

    <Popover>
      <Trigger>
        components
        <Arrow />
      </Trigger>
      <Content align="start">
        <A to="dropdown-menu">dropdown menu</A>
        <A to="#">menubar</A>
      </Content>
    </Popover>

    <Popover>
      <Trigger>
        primitives
        <Arrow />
      </Trigger>
      <Content align="start">
        <A to="#">button</A>
        <A to="#">menu</A>
        <A to="#">popover</A>
        <A to="#">roving group</A>
      </Content>
    </Popover>

    <Popover>
      <Trigger>
        utilities
        <Arrow />
      </Trigger>
      <Content align="start">
        <A to="#">dismissable layer</A>
        <A to="#">focus guards</A>
        <A to="#">focus trap</A>
        <A to="#">native</A>
        <A to="#">popper</A>
        <A to="#">portal</A>
        <A to="#">presence</A>
      </Content>
    </Popover>

    <A to="test">[test]</A>
  </div>
);
