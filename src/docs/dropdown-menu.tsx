import { DropdownMenu } from '@lib';
import { ChevronRight } from 'lucide-react';
import { clsx } from '../clsx';
import { Code } from '../ui/code';
import { DocPage } from '../ui/doc-page';
import { slotProps, styled } from '../utils';

const Trigger = styled(DropdownMenu.Trigger)(clsx.trigger);
const TriggerItem = styled(DropdownMenu.Trigger)(clsx.menu.item);
const Content = styled(DropdownMenu.Content)(clsx.content);
const Label = styled(DropdownMenu.Label)(clsx.menu.label);
const Item = styled(DropdownMenu.Item)(clsx.menu.item);
const Separator = styled(DropdownMenu.Separator)(clsx.menu.separator);

const element = (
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

const anathomy = `
import { DropdownMenu } from "@lib";

export default () => (
  <DropdownMenu>
    <DropdownMenu.Trigger />
    <DropdownMenu.Content>
      <DropdownMenu.Label />
      <DropdownMenu.Item />
      <DropdownMenu.Separator />

      <DropdownMenu.CheckboxItem />

      <DropdownMenu.RadioGroup>
        <DropdownMenu.RadioItem />
      </DropdownMenu.RadioGroup>

      <DropdownMenu.Group>
        <DropdownMenu.Item />
      </DropdownMenu.Group>

      <DropdownMenu>
        <DropdownMenu.Trigger />
        <DropdownMenu.Content>
          <DropdownMenu.Item />
        </DropdownMenu.Content>
      </DropdownMenu>
    </DropdownMenu.Content>
  </DropdownMenu>
);`;

const apis = {
  Root: {
    description: 'Provide the main component context.',
    props: {
      open: {
        type: 'boolean',
      },
      defaultOpen: {
        type: 'boolean',
      },
      onOpenChange: {
        type: '(open: boolean) => void',
      },
    },
  },
  Trigger: {
    description: 'The button that toggles the dropdown menu.',
    renders: 'button',
    props: { ...slotProps },
  },
  Content: {
    description: 'Layer shown when the menu is open.',
    renders: 'div',
    props: {
      ...slotProps,
      align: {
        type: '"start" | "end"',
        default: '"start"',
      },
      loopFocus: {
        type: 'boolean',
        default: 'true',
      },
    },
  },
  Item: {
    description: '',
    renders: 'button',
    props: {
      ...slotProps,
      onItemSelect: {
        type: '(event: ItemSelectEvent) => void;',
      },
    },
  },
  Group: {
    description: (
      <>
        Used to group multiple <Code>Item</Code>s together.
      </>
    ),
    renders: 'div',
    props: {
      ...slotProps,
      disabled: {
        type: 'boolean',
      },
    },
  },
  Label: {
    description: 'An accessible element to render label. It is not focusable.',
    renders: 'div',
    props: slotProps,
  },
  Separator: {
    description: 'Visually separates items in a menu.',
    renders: 'div',
    props: slotProps,
  },
};

export const dropdownMenu = (
  <DocPage
    title="Dropdown Menu"
    description="A menu with a set of actions, triggered by a button."
    element={element}
    anathomy={anathomy}
    apis={apis}
  />
);
