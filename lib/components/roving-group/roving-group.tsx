import { useCallback, useState, type FocusEvent } from 'react';
import { Native, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { composeHandlers, focus, focusFirst, match } from '@lib/utils';
import { getFocusIntent } from './get-focus-intent';
import { RovingGroupGroup } from './roving-group-group';
import { RovingGroupItem } from './roving-group-item';
import {
  ROVING_GROUP_NAME,
  RovingGroupContext,
  useRovingGroupCollectionRoot,
  type Direction,
  type Orientation,
} from './roving-group-scope';

type RovingGroupProps = NativeProps<'div'> & {
  dir?: Direction;
  orientation?: Orientation;
  disabled?: boolean;
  currentId?: string;
  defaultCurrentId?: string;
  onCurrentIdChange?(id: string): void;
  onEntryFocus?(event: FocusEvent): void;
};

export const RovingGroup = (inProps: RovingGroupProps) => {
  const {
    orientation = 'vertical',
    disabled = false,
    currentId: currentIdProp,
    defaultCurrentId = '',
    onCurrentIdChange,
    onEntryFocus,
    onKeyDown,
    onFocus,
    ...props
  } = inProps;

  const [currentId, setCurrentId] = useControllableState<string>({
    prop: currentIdProp,
    defaultProp: defaultCurrentId,
    onChange: onCurrentIdChange,
  });

  const [RovingGroupCollection, getItems] = useRovingGroupCollectionRoot();
  const [itemsCount, setItemsCount] = useState(0);
  const hasItems = itemsCount > 0;
  const hasCurrent = currentId !== '';
  const tabIndex = hasItems && hasCurrent ? -1 : 0;

  const dir = props.dir || 'ltr';

  return (
    <RovingGroupContext
      dir={dir}
      orientation={orientation}
      disabled={disabled}
      currentId={currentId}
      onCurrentIdChange={setCurrentId}
    >
      <RovingGroupCollection
        onItemAdd={useCallback(() => setItemsCount((c) => c + 1), [])}
        onItemRemove={useCallback(() => setItemsCount((c) => c - 1), [])}
      >
        <Native.div
          tabIndex={tabIndex}
          aria-orientation={orientation}
          {...props}
          onKeyDown={composeHandlers(onKeyDown, (event) => {
            if (event.target !== event.currentTarget) return;

            const intent = getFocusIntent({ event, dir, orientation });
            if (intent) {
              const items = getItems().filter((i) => !i.disabled);
              const lastIndex = items.length - 1;
              const index = match(intent, {
                first: 0,
                next: 0,
                last: lastIndex,
                prev: lastIndex,
              });

              if (index === undefined) return;
              focus(items[index]?.element);

              event.preventDefault();
            }
          })}
          onFocus={composeHandlers(onFocus, (event) => {
            if (event.target !== event.currentTarget) return;

            onEntryFocus?.(event);
            if (!event.defaultPrevented) {
              const items = getItems().filter((i) => !i.disabled);
              const active = items.find((i) => i.active);
              const current = items.find((i) => i.id === currentId);
              const elements = ([active, current, ...items] as typeof items)
                .filter(Boolean)
                .map((i) => i.element);

              focusFirst(elements);
            }
          })}
        />
      </RovingGroupCollection>
    </RovingGroupContext>
  );
};

RovingGroup.displayName = ROVING_GROUP_NAME;
RovingGroup.Item = RovingGroupItem;
RovingGroup.Group = RovingGroupGroup;
