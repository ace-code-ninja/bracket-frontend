import { Skeleton } from '@/components/ui/skeleton';

import { cn } from '@/lib/utils';

export const SkeletonLeaderBoardItem = ({
  variant,
}: {
  variant?: 'current';
}) => {
  return (
    <Skeleton
      className={cn('h-16 w-full rounded-none')}
      style={{
        backgroundColor:
          variant === 'current'
            ? 'var(--leaderboard-item-current-bg)'
            : 'var(--leaderboard-item-bg)',
      }}
    />
  );
};
