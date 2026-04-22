import React, { useCallback } from 'react';
import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';
import { Loading } from '../Loading/Loading';
import './VirtualList.css';

export interface VirtualListItem<T> {
  /** Unique identifier for the item */
  id: string | number;
  /** Item data */
  data: T;
}

export interface VirtualListProps<T> {
  /** Array of items to render */
  items: VirtualListItem<T>[];
  /** Render function for each item */
  renderItem: (item: VirtualListItem<T>, index: number) => React.ReactNode;
  /** Height of each item - required for proper virtualization */
  itemHeight: number;
  /** Whether there are more items to load when scrolling down */
  hasMoreDown?: boolean;
  /** Whether there are more items to load when scrolling up */
  hasMoreUp?: boolean;
  /** Whether loading more items from bottom */
  isLoadingDown?: boolean;
  /** Whether loading more items from top */
  isLoadingUp?: boolean;
  /** Callback to load more items when scrolling down */
  loadMoreDown?: () => void;
  /** Callback to load more items when scrolling up */
  loadMoreUp?: () => void;
  /** Optional container className */
  className?: string;
  /** Style object for the container */
  style?: React.CSSProperties;
  /** Custom loading component for top */
  loadingUpComponent?: React.ReactNode;
  /** Custom loading component for bottom */
  loadingDownComponent?: React.ReactNode;
}

export function VirtualList<T>({
  items,
  renderItem,
  itemHeight,
  hasMoreDown,
  hasMoreUp,
  isLoadingDown = false,
  isLoadingUp = false,
  loadMoreDown,
  loadMoreUp,
  className = '',
  style,
  loadingUpComponent,
  loadingDownComponent,
}: VirtualListProps<T>) {
  const virtuosoRef = React.useRef<VirtuosoHandle>(null);

  const endReached = useCallback(() => {
    if (hasMoreDown && loadMoreDown && !isLoadingDown) {
      loadMoreDown();
    }
  }, [hasMoreDown, loadMoreDown, isLoadingDown]);

  const startReached = useCallback(() => {
    if (hasMoreUp && loadMoreUp && !isLoadingUp) {
      loadMoreUp();
    }
  }, [hasMoreUp, loadMoreUp, isLoadingUp]);

  const defaultLoading = <Loading size="medium" />;

  return (
    <Virtuoso
      ref={virtuosoRef}
      className={`virtual-list ${className}`}
      style={style}
      data={items}
      itemContent={(index) => renderItem(items[index], index)}
      endReached={endReached}
      startReached={startReached}
      components={{
        Footer: hasMoreDown && isLoadingDown
          ? () => loadingDownComponent || defaultLoading
          : undefined,
        Header: hasMoreUp && isLoadingUp
          ? () => loadingUpComponent || defaultLoading
          : undefined,
      }}
    />
  );
}