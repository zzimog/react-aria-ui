import { DropdownMenu } from '@lib';
import { ChevronRight } from 'lucide-react';
import { clsx } from '../../clsx';
import { styled } from '../../utils';

const Trigger = styled(DropdownMenu.Trigger)(clsx.trigger);
const TriggerItem = styled(DropdownMenu.Trigger)(clsx.menu.item);
const Content = styled(DropdownMenu.Content)(clsx.content);
const Label = styled(DropdownMenu.Label)(clsx.menu.label);
const Item = styled(DropdownMenu.Item)(clsx.menu.item);
const Separator = styled(DropdownMenu.Separator)(clsx.menu.separator);

export default () => (
  <DropdownMenu>
    <Trigger>Open</Trigger>
    <Content>
      <Label>New</Label>
      <Item>File</Item>
      <Item>Folder</Item>
      <Separator />
      <Item>Save</Item>
      <Item>Save As...</Item>
      <Item disabled>Save All</Item>
      <Separator />
      <DropdownMenu>
        <TriggerItem>
          Preferences
          <ChevronRight className="ml-auto" />
        </TriggerItem>
        <Content>
          <Item>Profiles</Item>
          <Item>Settings</Item>
          <Item>Extensions</Item>
          <Item>Tasks</Item>
          <Separator />
          <DropdownMenu>
            <TriggerItem>
              Themes
              <ChevronRight className="ml-auto" />
            </TriggerItem>
            <Content>
              <Item>Color</Item>
              <Item>File Icon</Item>
              <Item>Product Icon</Item>
            </Content>
          </DropdownMenu>
        </Content>
      </DropdownMenu>
    </Content>
  </DropdownMenu>
);
