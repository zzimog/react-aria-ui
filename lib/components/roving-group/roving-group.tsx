import { Native, type NativeProps } from '@components';
import { useControllableState } from '@hooks';
import { createCollection, createContext } from '@utils';
import { RovingGroupItem } from './roving-group-item';

type Direction = 'ltr' | 'rtl';

type Orientation = 'horizontal' | 'vertical';

const DISPLAY_NAME = 'RovingGroup';

/**
 * Context
 */
type RovingGroupContextValue = {
  dir: Direction;
  orientation: Orientation;
  disabled: boolean;
  currentId?: string;
  onCurrentIdChange(id: string): void;
};

const [RovingGroupContext, useRovingGroupContext] =
  createContext<RovingGroupContextValue>(DISPLAY_NAME);

/**
 * Collection
 */
type RovingGroupItemsData = {
  disabled: boolean;
};

const [useRovingGroupCollectionRoot, useRovingGroupCollectionItem] =
  createCollection<RovingGroupItemsData>(DISPLAY_NAME);

/**
 * Root
 */
type RovingGroupProps = NativeProps<'div'> & {
  dir?: Direction;
  orientation?: Orientation;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?(id: string): void;
};

/**
 * @todo Implement controllable state.
 */
export const RovingGroup = (inProps: RovingGroupProps) => {
  const {
    orientation = 'vertical',
    disabled = false,
    value,
    defaultValue,
    onValueChange,
    ...props
  } = inProps;

  const [RovingGroupCollection] = useRovingGroupCollectionRoot();
  const [currentId, setCurrentId] = useControllableState<string | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  return (
    <RovingGroupContext
      dir={props.dir || 'ltr'}
      orientation={orientation}
      disabled={disabled}
      currentId={currentId}
      onCurrentIdChange={setCurrentId}
    >
      <RovingGroupCollection>
        <Native.div {...props} />
      </RovingGroupCollection>
    </RovingGroupContext>
  );
};

RovingGroup.displayName = DISPLAY_NAME;
RovingGroup.useContext = useRovingGroupContext;
RovingGroup.useCollection = useRovingGroupCollectionItem;
RovingGroup.Item = RovingGroupItem;
