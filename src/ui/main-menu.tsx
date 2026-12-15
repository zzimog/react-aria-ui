import { NavigationMenu } from '@lib';
import { ChevronDown, Hash } from 'lucide-react';
import { Link } from 'react-router';
import { clsxPreset } from '../clsx';
import { docs } from '../pages';
import { styled } from '../utils';

const clsxLink = 'inline-flex items-center text-sm hover:underline';

const Item = styled(NavigationMenu.Item)(clsxLink);
const Trigger = styled(NavigationMenu.Trigger)(clsxLink);

const Arrow = styled(ChevronDown)('mt-1 size-4');
const Content = styled(NavigationMenu.Content)(
  'grid',
  'gap-2',
  'p-4',
  '-ml-4',
  'rounded',
  'shadow',
  'bg-white',
  'z-100',
  ...clsxPreset.presence
);

export const MainMenu = () => (
  <NavigationMenu className="flex items-center gap-4 py-16">
    <Item asChild>
      <Link aria-label="Home" to="/">
        <Hash />
      </Link>
    </Item>

    <NavigationMenu.Menu>
      <Trigger>
        components
        <Arrow />
      </Trigger>

      <Content>
        <ul>
          {docs.map((page, i) => (
            <li key={`${i}-${page.alias}`}>
              <Item asChild>
                <Link to={page.alias}>{page.title.toLowerCase()}</Link>
              </Item>
            </li>
          ))}
        </ul>
      </Content>
    </NavigationMenu.Menu>

    <Item asChild>
      <Link to="test">[test]</Link>
    </Item>
  </NavigationMenu>
);

/*
<div hidden>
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
</div>
*/
