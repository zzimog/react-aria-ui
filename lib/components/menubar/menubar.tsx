import { useRef, useState } from 'react';
import { Menu, RovingGroup, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { clamp } from '@lib/utils';
import { MenubarContent } from './menubar-content';
import { MenubarMenu } from './menubar-menu';
import {
  MENUBAR_NAME,
  MenubarContext,
  useMenubarCollectionRoot,
} from './menubar-scope';
import { MenubarTrigger } from './menubar-trigger';

type RovingGroupProps = NativeProps<typeof RovingGroup>;
type MenubarProps = RovingGroupProps & {
  value?: string;
  defaultValue?: string;
  onValueChange?(value: string): void;
};

export const Menubar = (inProps: MenubarProps) => {
  const {
    value: valueProp,
    defaultValue = '',
    onValueChange,
    onKeyDown,
    ...props
  } = inProps;

  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  const [current, setCurrent] = useState('');
  const [MenubarCollection, getItems] = useMenubarCollectionRoot();
  const isKeyboardFocusRef = useRef(false);

  return (
    <MenubarContext
      isKeyboardFocusRef={isKeyboardFocusRef}
      value={value}
      current={current}
      onValueChange={setValue}
      onCurrentChange={setCurrent}
    >
      <MenubarCollection>
        <RovingGroup
          role="menubar"
          orientation="horizontal"
          currentId={current}
          onCurrentIdChange={setCurrent}
          {...props}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;

            const KEYS = ['ArrowLeft', 'ArrowRight'];
            if (props.dir === 'rtl') KEYS.reverse();

            if (KEYS.includes(event.key)) {
              const items = getItems().filter((i) => !i.disabled);
              if (event.key === KEYS[0]) items.reverse();

              const activeIndex = items.findIndex((i) => i.value === value);
              const nextIndex = clamp(activeIndex + 1, 0, items.length, true);
              const nextValue = items[nextIndex]?.value;

              if (nextValue) setValue(nextValue);
              event.preventDefault();
            }
          }}
        />
      </MenubarCollection>
    </MenubarContext>
  );
};

Menubar.displayName = MENUBAR_NAME;
Menubar.Menu = MenubarMenu;
Menubar.Trigger = MenubarTrigger;
Menubar.Content = MenubarContent;

Menubar.Item = Menu.Item;
Menubar.Item.displayName = `${MENUBAR_NAME}.Item`;

Menubar.Group = Menu.Group;
Menubar.Group.displayName = `${MENUBAR_NAME}.Group`;

Menubar.Label = Menu.Label;
Menubar.Label.displayName = `${MENUBAR_NAME}.Label`;

Menubar.Separator = Menu.Separator;
Menubar.Separator.displayName = `${MENUBAR_NAME}.Separator`;
