import {
  createElement,
  useCallback,
  useRef,
  useState,
  type FC,
  type PropsWithChildren,
  type Ref,
} from 'react';
import { Native } from '../components/native';
import { useMergedRef } from '../hooks/use-merged-ref';
import { createContext } from './create-context';
import { shallowEqual } from './shallow-equal';

type CollectionItemsData<T extends object> = ({
  element: HTMLElement;
} & T)[];

type ContextValue<T extends object> = {
  getItems(): CollectionItemsData<T>;
  onItemAdd(item: HTMLElement, data: T): void;
  onItemRemove(item: HTMLElement): void;
};

type CollectionItemProps<T extends object> = PropsWithChildren<
  T & { ref?: Ref<HTMLElement> }
>;

type CollectionRootHook<T extends object> = () => readonly [
  FC<PropsWithChildren>,
  () => CollectionItemsData<T>,
];

type CollectionItemHook<T extends object> = () => readonly [
  FC<CollectionItemProps<T>>,
  () => CollectionItemsData<T>,
];

/**
 * Creates a typed collection primitive: a set of components and hooks that
 * let descendants register themselves and be read back in DOM order.
 *
 * The `name` is used to build the display names of the generated components
 * (e.g. `${name}.Root`) and to label errors thrown when a hook is used
 * outside of its provider, which makes debugging easier in React DevTools.
 *
 * @template T - Shape of the data attached to each item. Must be an object,
 * so it can be compared with a shallow equality check when an item
 * re-registers.
 *
 * @param name - Display name of the collection, used for component display
 * names and error messages.
 *
 * @returns A readonly tuple of three elements:
 * - `[0]` — `Item`: component that registers its DOM element and `T` data
 *   in the collection on mount and unregisters on unmount.
 * - `[1]` — `useCollection`: hook that creates a collection scope and
 *   returns `[Root, getItems]`. Call it in the component that owns the
 *   collection and render `Root` around the items.
 * - `[2]` — `useCollectionItems`: hook for descendants of `Root` that
 *   returns the (non-reactive) `getItems` getter from the nearest context.
 *
 * @example
 * ```tsx
 * const [Item, useCollection, useItems] = createCollection<{ value: string }>("Tabs");
 *
 * function Tabs({ children }: PropsWithChildren) {
 *   const [Root, getItems] = useCollection();
 *   return <Root onKeyDown={() => getItems()}>{children}</Root>;
 * }
 *
 * function Tab({ value }: { value: string }) {
 *   const getItems = useItems();
 *   return <Item value={value} onFocus={() => getItems()} />;
 * }
 * ```
 */
export function createCollection<T extends object>(
  name: string
): readonly [CollectionRootHook<T>, CollectionItemHook<T>] {
  const COLLECTION_NAME = `${name}Collection`;
  const [CollectionContext, useCollectionContext] =
    createContext<ContextValue<T>>(COLLECTION_NAME);

  function useCollectionRoot(): readonly [
    FC<PropsWithChildren>,
    () => CollectionItemsData<T>,
  ] {
    const [collectionRoot] = useState(() => {
      const items = new Map<HTMLElement, T>();
      let sorted: CollectionItemsData<T> | null = null;

      const context = {
        getItems() {
          return (sorted ??= getSortedItemsData(items));
        },
        onItemAdd(item: HTMLElement, data: T) {
          const prev = items.get(item);
          if (prev && shallowEqual(prev, data)) return;
          items.set(item, data);
          sorted = null;
        },
        onItemRemove(item: HTMLElement) {
          items.delete(item);
          sorted = null;
        },
      };

      /**
       * Root
       */
      const CollectionRoot = ({ children }: PropsWithChildren) => {
        return createElement(CollectionContext, context, children);
      };
      CollectionRoot.displayName = `${COLLECTION_NAME}.Root`;

      return [CollectionRoot, context.getItems] as const;
    });

    return collectionRoot;
  }

  /**
   * Item
   */
  const ITEM_DISPLAY_NAME = `${COLLECTION_NAME}.Item`;
  const CollectionItem = (inProps: CollectionItemProps<T>) => {
    const { ref: refProp, children, ...props } = inProps;
    const collection = useCollectionContext(ITEM_DISPLAY_NAME);

    const itemDataRef = useRef(props);
    if (!shallowEqual(itemDataRef.current, props)) {
      itemDataRef.current = props;
    }

    const ref = useCallback(
      (node: HTMLElement) => {
        const itemData = itemDataRef.current as T;
        collection.onItemAdd(node, itemData);
        return () => collection.onItemRemove(node);
      },
      [collection]
    );

    return createElement(Native.div, {
      ref: useMergedRef(refProp, ref),
      asChild: true,
      children,
    });
  };
  CollectionItem.displayName = ITEM_DISPLAY_NAME;

  const useCollectionItem = () => {
    const context = useCollectionContext(ITEM_DISPLAY_NAME);
    return [CollectionItem, context.getItems] as const;
  };

  return [useCollectionRoot, useCollectionItem];
}

function getSortedItemsData<T extends object>(items: Map<HTMLElement, T>) {
  return Array.from(items.entries())
    .map(([element, data]) => ({ element, ...data }))
    .sort(({ element: a }, { element: b }) => {
      const position = a.compareDocumentPosition(b);
      const isFollowing = Node.DOCUMENT_POSITION_FOLLOWING;
      return position & isFollowing ? -1 : 1;
    });
}
