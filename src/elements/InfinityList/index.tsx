import { PropsWithChildren, ReactNode, useCallback, useRef } from 'react';

import { cn } from '@/lib/utils.ts';

type InfinityListProps = PropsWithChildren & {
  className?: string;
  isLoading: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  data: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  renderItemComponent: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  SkeletonComponent: ReactNode;
};

export const InfinityList = ({
  className = 'gap-4',
  isLoading,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  data,
  renderItemComponent,
  SkeletonComponent,
}: InfinityListProps) => {
  //* Refs
  const observer = useRef<IntersectionObserver>();

  // Infinite Scroll
  const lastElementRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      });

      if (node) observer.current.observe(node);
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage, isLoading]
  );

  return (
    <div className={cn('grid', className)}>
      {/* List of items */}
      {data.map((props, index) => renderItemComponent({ ...props, index }))}

      {/* Leaderboard Infinite Scroll Spinner */}
      {(isLoading || isFetchingNextPage) && SkeletonComponent}

      {/* Element to trigger the infinite scroll */}
      <div ref={lastElementRef}></div>
    </div>
  );
};
