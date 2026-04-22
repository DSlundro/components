import type { Meta, StoryObj } from '@storybook/react';
import { VirtualList, VirtualListItem } from './VirtualList';
import { useState } from 'react';

const meta = {
  title: 'Components/VirtualList',
  component: VirtualList,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    hasMoreDown: { control: 'boolean' },
    hasMoreUp: { control: 'boolean' },
    isLoadingDown: { control: 'boolean' },
    isLoadingUp: { control: 'boolean' },
    itemHeight: { control: 'number' },
  },
} satisfies Meta<typeof VirtualList<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

const generateItems = (count: number, startId: number): VirtualListItem<string>[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: startId + i,
    data: `Item ${startId + i}`,
  }));
};

const SimpleItem = ({ item }: { item: VirtualListItem<string> }) => (
  <div style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
    {item.data}
  </div>
);

export const Default: Story = {
  args: {
    items: generateItems(50, 0),
    renderItem: (item) => <SimpleItem item={item} />,
    itemHeight: 48,
    hasMoreDown: false,
    hasMoreUp: false,
  },
};

export const WithLoadMoreDown: Story = {
  render: (args) => {
    const [items, setItems] = useState(generateItems(20, 0));
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMore = () => {
      setLoading(true);
      setTimeout(() => {
        setItems((prev) => [...prev, ...generateItems(10, prev.length)]);
        setLoading(false);
        if (items.length >= 50) setHasMore(false);
      }, 1000);
    };

    return (
      <div style={{ height: '400px' }}>
        <VirtualList
          {...args}
          items={items}
          loadMoreDown={loadMore}
          isLoadingDown={loading}
          hasMoreDown={hasMore}
        />
      </div>
    );
  },
  args: {
    renderItem: (item) => <SimpleItem item={item} />,
    itemHeight: 48,
  },
};

export const WithLoadMoreUp: Story = {
  render: (args) => {
    const [items, setItems] = useState(generateItems(20, 0));
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMore = () => {
      setLoading(true);
      setTimeout(() => {
        const newItems = generateItems(10, -10);
        setItems((prev) => [...newItems, ...prev]);
        setLoading(false);
        if (items.length >= 50) setHasMore(false);
      }, 1000);
    };

    return (
      <div style={{ height: '400px' }}>
        <VirtualList
          {...args}
          items={items}
          loadMoreUp={loadMore}
          isLoadingUp={loading}
          hasMoreUp={hasMore}
        />
      </div>
    );
  },
  args: {
    renderItem: (item) => <SimpleItem item={item} />,
    itemHeight: 48,
  },
};

export const Bidirectional: Story = {
  render: (args) => {
    const [items, setItems] = useState(generateItems(20, 0));
    const [loadingDown, setLoadingDown] = useState(false);
    const [loadingUp, setLoadingUp] = useState(false);
    const [hasMoreDown, setHasMoreDown] = useState(true);
    const [hasMoreUp, setHasMoreUp] = useState(true);

    const loadMoreDown = () => {
      setLoadingDown(true);
      setTimeout(() => {
        setItems((prev) => [...prev, ...generateItems(10, prev.length)]);
        setLoadingDown(false);
        if (items.length >= 80) setHasMoreDown(false);
      }, 1000);
    };

    const loadMoreUp = () => {
      setLoadingUp(true);
      setTimeout(() => {
        const newItems = generateItems(10, -10);
        setItems((prev) => [...newItems, ...prev]);
        setLoadingUp(false);
        if (items.length >= 80) setHasMoreUp(false);
      }, 1000);
    };

    return (
      <div style={{ height: '400px' }}>
        <VirtualList
          {...args}
          items={items}
          loadMoreDown={loadMoreDown}
          loadMoreUp={loadMoreUp}
          isLoadingDown={loadingDown}
          isLoadingUp={loadingUp}
          hasMoreDown={hasMoreDown}
          hasMoreUp={hasMoreUp}
        />
      </div>
    );
  },
  args: {
    renderItem: (item) => <SimpleItem item={item} />,
    itemHeight: 48,
  },
};

export const CustomLoadingComponent: Story = {
  args: {
    items: generateItems(20, 0),
    renderItem: (item) => <SimpleItem item={item} />,
    itemHeight: 48,
    hasMoreDown: true,
    isLoadingDown: true,
    loadingDownComponent: (
      <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>
        Caricamento personalizzato...
      </div>
    ),
  },
};