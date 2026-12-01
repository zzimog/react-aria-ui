import { Menubar } from '@lib';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { clsx } from './clsx';
import { styled } from './utils';

const Menu = Menubar.Menu;
const Item = styled(Menubar.Item)(clsx.menu.item);
const Trigger = styled(Menubar.Trigger)(clsx.menu.item);
const Content = styled(Menubar.Content)(clsx.content);
const ArrowDown = styled(ChevronDown)('mt-1 -ml-1');
const ArrowRight = styled(ChevronRight)('ml-1');

export const Test = () => {
  return (
    <Menubar className={clsx.menu.bar}>
      <Menu>
        <Trigger>
          Trigger 1
          <ArrowDown />
        </Trigger>
        <Content>
          <Item>Item 1</Item>
          <Item>Item 2</Item>
          <Menu>
            <Trigger>
              Sub trigger
              <ArrowRight />
            </Trigger>
            <Content>
              <Item>Sub item 1</Item>
              <Item>Sub item 2</Item>
              <Item>Sub item 3</Item>
            </Content>
          </Menu>
        </Content>
      </Menu>

      <Menu>
        <Trigger>
          Trigger 2
          <ArrowDown />
        </Trigger>
        <Content>
          <Item>Item 1</Item>
          <Item>Item 2</Item>
          <Item>Item 3</Item>
        </Content>
      </Menu>

      <Item>Item 1</Item>
      <Item>Item 2</Item>
      <Item>Item 3</Item>
    </Menubar>
  );
};
