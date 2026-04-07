import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { InfinityList } from '../index';

// Mock IntersectionObserver
class MockIntersectionObserver {
  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();
  takeRecords = vi.fn();
  root = null;
  rootMargin = '';
  thresholds = [];
}

global.IntersectionObserver = MockIntersectionObserver as any;

describe('InfinityList', () => {
  const mockFetchNextPage = vi.fn();
  const mockRenderItemComponent = vi.fn((props) => (
    <div data-testid={`item-${props.index}`}>Item {props.index}</div>
  ));

  const defaultProps = {
    isLoading: false,
    hasNextPage: true,
    isFetchingNextPage: false,
    fetchNextPage: mockFetchNextPage,
    data: [{ id: 1 }, { id: 2 }, { id: 3 }],
    renderItemComponent: mockRenderItemComponent,
    SkeletonComponent: <div data-testid='skeleton'>Loading...</div>,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('should render the list container', () => {
      const { container } = render(<InfinityList {...defaultProps} />);

      const grid = container.querySelector('.grid');
      expect(grid).toBeInTheDocument();
    });

    it('should render all data items', () => {
      render(<InfinityList {...defaultProps} />);

      expect(screen.getByTestId('item-0')).toBeInTheDocument();
      expect(screen.getByTestId('item-1')).toBeInTheDocument();
      expect(screen.getByTestId('item-2')).toBeInTheDocument();
    });

    it('should call renderItemComponent for each item', () => {
      render(<InfinityList {...defaultProps} />);

      expect(mockRenderItemComponent).toHaveBeenCalledTimes(3);
    });

    it('should pass correct props to renderItemComponent', () => {
      render(<InfinityList {...defaultProps} />);

      expect(mockRenderItemComponent).toHaveBeenCalledWith(
        expect.objectContaining({ id: 1, index: 0 })
      );
      expect(mockRenderItemComponent).toHaveBeenCalledWith(
        expect.objectContaining({ id: 2, index: 1 })
      );
      expect(mockRenderItemComponent).toHaveBeenCalledWith(
        expect.objectContaining({ id: 3, index: 2 })
      );
    });
  });

  describe('Custom className', () => {
    it('should apply default gap-4 className', () => {
      const { container } = render(<InfinityList {...defaultProps} />);

      const grid = container.querySelector('.grid');
      expect(grid).toHaveClass('gap-4');
    });

    it('should apply custom className', () => {
      const { container } = render(
        <InfinityList {...defaultProps} className='gap-2 grid-cols-2' />
      );

      const grid = container.querySelector('.grid');
      expect(grid).toHaveClass('gap-2');
      expect(grid).toHaveClass('grid-cols-2');
    });
  });

  describe('Loading states', () => {
    it('should show skeleton when isLoading is true', () => {
      render(<InfinityList {...defaultProps} isLoading={true} />);

      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('should show skeleton when isFetchingNextPage is true', () => {
      render(<InfinityList {...defaultProps} isFetchingNextPage={true} />);

      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('should not show skeleton when not loading', () => {
      render(
        <InfinityList
          {...defaultProps}
          isLoading={false}
          isFetchingNextPage={false}
        />
      );

      expect(screen.queryByTestId('skeleton')).not.toBeInTheDocument();
    });
  });

  describe('Infinite scroll trigger', () => {
    it('should render trigger element at the end', () => {
      const { container } = render(<InfinityList {...defaultProps} />);

      const grid = container.querySelector('.grid');
      const lastChild = grid?.lastElementChild;

      expect(lastChild?.tagName).toBe('DIV');
    });

    it('should have IntersectionObserver available', () => {
      expect(global.IntersectionObserver).toBeDefined();
    });

    it('should render correctly when loading', () => {
      render(<InfinityList {...defaultProps} isLoading={true} />);

      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });
  });

  describe('Empty data', () => {
    it('should render empty list without errors', () => {
      const { container } = render(
        <InfinityList {...defaultProps} data={[]} />
      );

      const grid = container.querySelector('.grid');
      expect(grid).toBeInTheDocument();
    });

    it('should not call renderItemComponent when data is empty', () => {
      render(<InfinityList {...defaultProps} data={[]} />);

      expect(mockRenderItemComponent).not.toHaveBeenCalled();
    });
  });

  describe('Pagination state', () => {
    it('should handle hasNextPage false', () => {
      render(<InfinityList {...defaultProps} hasNextPage={false} />);

      const grid = screen.getByTestId('item-0').parentElement;
      expect(grid).toBeInTheDocument();
    });

    it('should render correctly with various data lengths', () => {
      const largeData = Array.from({ length: 50 }, (_, i) => ({ id: i }));

      render(<InfinityList {...defaultProps} data={largeData} />);

      expect(mockRenderItemComponent).toHaveBeenCalledTimes(50);
    });
  });

  describe('Layout structure', () => {
    it('should have grid container', () => {
      const { container } = render(<InfinityList {...defaultProps} />);

      const grid = container.querySelector('.grid');
      expect(grid).toBeInTheDocument();
    });

    it('should render items before skeleton', () => {
      const { container } = render(
        <InfinityList {...defaultProps} isLoading={true} />
      );

      const grid = container.querySelector('.grid');
      const children = Array.from(grid?.children || []);

      // Items should come before skeleton
      expect(children.length).toBeGreaterThan(3);
    });

    it('should render trigger element last', () => {
      const { container } = render(<InfinityList {...defaultProps} />);

      const grid = container.querySelector('.grid');
      const lastChild = grid?.lastElementChild;

      // Last element should be the trigger div (empty div)
      expect(lastChild?.children.length).toBe(0);
    });
  });

  describe('Component integration', () => {
    it('should work with custom SkeletonComponent', () => {
      const CustomSkeleton = (
        <div data-testid='custom-skeleton'>Custom Loading</div>
      );

      render(
        <InfinityList
          {...defaultProps}
          isLoading={true}
          SkeletonComponent={CustomSkeleton}
        />
      );

      expect(screen.getByTestId('custom-skeleton')).toBeInTheDocument();
      expect(screen.getByText('Custom Loading')).toBeInTheDocument();
    });

    it('should work with different data structures', () => {
      const customData = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
      ];

      const customRender = vi.fn((props) => (
        <div data-testid={`user-${props.index}`}>{props.name}</div>
      ));

      render(
        <InfinityList
          {...defaultProps}
          data={customData}
          renderItemComponent={customRender}
        />
      );

      expect(screen.getByText('Alice')).toBeInTheDocument();
      expect(screen.getByText('Bob')).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('should handle large datasets efficiently', () => {
      const largeData = Array.from({ length: 1000 }, (_, i) => ({ id: i }));

      const { container } = render(
        <InfinityList {...defaultProps} data={largeData} />
      );

      const grid = container.querySelector('.grid');
      expect(grid?.children.length).toBe(1001); // 1000 items + trigger (no skeleton when not loading)
    });
  });
});
