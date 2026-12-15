import {
  createElement,
  useEffect,
  useMemo,
  useState,
  type FC,
  type PropsWithChildren,
  type Ref,
} from 'react';
import { Native } from '@lib/components';
import { useCallbackRef, useMergedRef } from '@lib/hooks';
import { createContext } from './create-context';
import { shallowEqual } from './shallow-equal';

type CollectionItemData<T extends object> = {
  element: HTMLElement;
} & T;

type ContextValue<T extends object> = {
  getItems(): CollectionItemData<T>[];
  onItemAdd(item: HTMLElement, data: T): void;
  onItemRemove(item: HTMLElement): void;
};

type CollectionRootProps = PropsWithChildren<{
  onItemAdd?(item: HTMLElement): void;
  onItemRemove?(item: HTMLElement): void;
}>;

type CollectionItemProps<T extends object> = PropsWithChildren<
  T & { ref?: Ref<HTMLElement> }
>;

type CollectionRootHook<T extends object> = () => readonly [
  FC<CollectionRootProps>,
  () => CollectionItemData<T>[],
];

type CollectionGetItemsHook<T extends object> =
  () => () => CollectionItemData<T>[];

type CollectionItem<T extends object> = FC<CollectionItemProps<T>>;

export function createCollection<T extends object>(
  name: string
): readonly [
  CollectionRootHook<T>,
  CollectionGetItemsHook<T>,
  CollectionItem<T>,
] {
  const BASE_NAME = `${name}.Collection`;
  const ROOT_NAME = `${BASE_NAME}.Root`;
  const ITEM_NAME = `${BASE_NAME}.Item`;

  const [CollectionContext, useCollectionContext] =
    createContext<ContextValue<T>>(BASE_NAME);

  function useCollectionRoot(): readonly [
    FC<PropsWithChildren>,
    () => CollectionItemData<T>[],
  ] {
    const [collectionRoot] = useState(() => {
      const items = new Map<HTMLElement, T>();
      let sorted: CollectionItemData<T>[] | null = null;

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
      const CollectionRoot = (inProps: CollectionRootProps) => {
        const { children, onItemAdd, onItemRemove } = inProps;
        const handleItemAdd = useCallbackRef(onItemAdd);
        const handleItemRemove = useCallbackRef(onItemRemove);

        const contextValue = useMemo(
          () => ({
            getItems: context.getItems,
            onItemAdd(item: HTMLElement, data: T) {
              const isNew = !items.has(item);
              context.onItemAdd(item, data);
              if (isNew) handleItemAdd(item);
            },
            onItemRemove(item: HTMLElement) {
              context.onItemRemove(item);
              handleItemRemove(item);
            },
          }),
          [handleItemAdd, handleItemRemove]
        );

        return createElement(CollectionContext, contextValue, children);
      };
      CollectionRoot.displayName = ROOT_NAME;

      return [CollectionRoot, context.getItems] as const;
    });

    return collectionRoot;
  }

  /**
   * Item
   */
  const CollectionItem = (inProps: CollectionItemProps<T>) => {
    const { ref: refProp, children, ...props } = inProps;
    const itemProps = props as T;

    const [node, setNode] = useState<HTMLElement | null>(null);
    const [itemData, setItemData] = useState<T>(itemProps);
    const collection = useCollectionContext(ITEM_NAME);

    if (!shallowEqual(itemData, itemProps)) {
      setItemData(itemProps);
    }

    useEffect(() => {
      if (node) {
        collection.onItemAdd(node, itemData);
        return () => collection.onItemRemove(node);
      }
    }, [node, collection, itemData]);

    return createElement(Native.div, {
      ref: useMergedRef(refProp, setNode),
      asChild: true,
      children,
    });
  };
  CollectionItem.displayName = ITEM_NAME;

  const useCollection = () => {
    const context = useCollectionContext(ITEM_NAME);
    return context.getItems;
  };

  return [useCollectionRoot, useCollection, CollectionItem];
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
