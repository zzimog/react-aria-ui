import { Popover } from '@lib';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router';
import { clsxPreset } from '../clsx';
import { cn, styled } from '../utils';

const clsxLink = 'font-semibold hover:underline';
const A = styled(Link)(clsxLink);
const Trigger = styled(Popover.Trigger)(clsxLink);

export const MainMenu = () => (
  <div className="flex items-center gap-2 py-16">
    <A to="/">home</A>
    <Popover>
      <Trigger className="flex items-center">
        components
        <ChevronDown className="mt-1 size-4" />
      </Trigger>
      <Popover.Content
        align="start"
        className={cn(
          'grid',
          'gap-2',
          'p-2',
          '-ml-2',
          'rounded',
          'shadow',
          'bg-white',
          ...clsxPreset.presence
        )}
      >
        <A to="/dropdown-menu">dropdown menu</A>
        <span>more to come...</span>
      </Popover.Content>
    </Popover>
  </div>
);
