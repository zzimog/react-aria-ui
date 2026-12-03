import { Menubar } from '@lib';
import { ChevronRight } from 'lucide-react';
import { clsx } from '../clsx';
import { styled } from '../utils';

const itemHoverCn = 'hover:bg-purple-200';

const Menu = Menubar.Menu;
const Trigger = styled(Menubar.Trigger)(clsx.menu.item, itemHoverCn);
const Content = styled(Menubar.Content)(clsx.content);
const Item = styled(Menubar.Item)(clsx.menu.item, itemHoverCn);
const Label = styled(Menubar.Label)(clsx.menu.label);
const Separator = styled(Menubar.Separator)(clsx.menu.separator);
const ArrowRight = styled(ChevronRight)('ml-1');

const SubTrigger = styled((props) => (
  <Menubar.Trigger {...props}>
    {props.children}
    <ArrowRight />
  </Menubar.Trigger>
))(clsx.menu.item, itemHoverCn);

export const Test = () => {
  return (
    <Menubar className={clsx.menu.bar}>
      <Menu>
        <Trigger>File</Trigger>
        <Content>
          <Label>New</Label>
          <Item>File</Item>
          <Item>Folder</Item>
          <Separator />
          <Item>Save</Item>
          <Item>Save As...</Item>
          <Item disabled>Save All</Item>
          <Separator />
          <Menu>
            <SubTrigger>Preferences</SubTrigger>
            <Content>
              <Item>Profiles</Item>
              <Item>Settings</Item>
              <Item>Extensions</Item>
              <Item>Tasks</Item>
              <Separator />
              <Menu>
                <SubTrigger>Themes</SubTrigger>
                <Content>
                  <Item>Color</Item>
                  <Item>File Icon</Item>
                  <Item>Product Icon</Item>
                </Content>
              </Menu>
            </Content>
          </Menu>
        </Content>
      </Menu>

      <Menu>
        <Trigger>Edit</Trigger>
        <Content>
          <Item>Undo</Item>
          <Item>Redo</Item>
          <Separator />
          <Item>Cut</Item>
          <Item>Copy</Item>
          <Item>Paste</Item>
          <Separator />
          <Item>Find</Item>
          <Item>Replace</Item>
        </Content>
      </Menu>

      <Menu>
        <Trigger>View</Trigger>
        <Content>
          <Item>Item</Item>
        </Content>
      </Menu>

      <Menu>
        <Trigger disabled>Help</Trigger>
      </Menu>
    </Menubar>
  );
};
