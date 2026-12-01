import { createCollection, createContext } from '@lib/utils';

type Direction = 'ltr' | 'rtl';

type Orientation = 'horizontal' | 'vertical';

const ROVING_GROUP_NAME = 'RovingGroup';

/**
 * Context
 */
type RovingGroupContextValue = {
  dir: Direction;
  orientation: Orientation | 'both';
  disabled: boolean;
  currentId?: string;
  onCurrentIdChange(id: string): void;
};

const [RovingGroupContext, useRovingGroupContext] =
  createContext<RovingGroupContextValue>(ROVING_GROUP_NAME);

/**
 * Collection
 */
type RovingGroupItemsData = {
  id: string;
  active: boolean;
  disabled: boolean;
};

const [
  useRovingGroupCollectionRoot,
  useRovingGroupCollection,
  RovingGroupCollectionItem,
] = createCollection<RovingGroupItemsData>(ROVING_GROUP_NAME);

export {
  type Direction,
  type Orientation,
  ROVING_GROUP_NAME,
  RovingGroupContext,
  RovingGroupCollectionItem,
  useRovingGroupCollection,
  useRovingGroupCollectionRoot,
  useRovingGroupContext,
};
