import { FC, useMemo } from 'react';

import { useParams } from '@tanstack/react-router';

import { LeaderBoardHeader } from '@/components/leaderboard/LeaderBoardHeader.tsx';
import { LeaderBoardItem } from '@/components/leaderboard/LeaderBoardItem';
import { NoLeaderBoard } from '@/components/leaderboard/NoLeaderBoard.tsx';
import { SkeletonLeaderBoardItem } from '@/components/leaderboard/SkeletonLeaderBoardItem.tsx';
import { UserPosition } from '@/components/leaderboard/UserPosition.component.tsx';

import { InfinityList } from '@/elements/InfinityList/index.tsx';

import { LeaderboardItemData } from '@/@types/api.types';

interface Props {
  data: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  isLeaderboardLoading: boolean;
  isLeaderboardSuccess?: boolean;
  isLeaderFetchingNextPage: boolean;
  hasLeaderboardNextPage: boolean;
  fetchNextLeaderboardPage: () => void;
  skeletonArray?: number[];
  isCurrentTournamentEnded?: boolean;
  variant: 'today' | 'week' | 'month' | 'season';
}

export const LeaderboardComponent: FC<Props> = ({
  data = [],
  isLeaderboardLoading,
  isLeaderFetchingNextPage,
  hasLeaderboardNextPage,
  fetchNextLeaderboardPage,
  isCurrentTournamentEnded = false,
  variant,
}) => {
  const { bracketId } = useParams({
    from: '/leaderboard/_leaderboardLayout/$bracketId',
  });

  const isLeaderBoard = useMemo(() => !!data.length, [data]);

  if (!isLeaderBoard) {
    return <NoLeaderBoard variant={variant} />;
  }

  return (
    <>
      <LeaderBoardHeader />

      <div className='mb-2'>
        <UserPosition bracketId={bracketId} />
      </div>

      <InfinityList
        className='gap-0'
        data={data}
        fetchNextPage={fetchNextLeaderboardPage}
        hasNextPage={hasLeaderboardNextPage}
        isFetchingNextPage={isLeaderFetchingNextPage}
        isLoading={isLeaderboardLoading}
        renderItemComponent={(
          leaderboardItem: LeaderboardItemData,
          index: number
        ) => (
          <LeaderBoardItem
            key={leaderboardItem.userId}
            isClickable
            isCurrentTournamentEnded={isCurrentTournamentEnded}
            index={index}
            {...leaderboardItem}
          />
        )}
        SkeletonComponent={<SkeletonLeaderBoardItem />}
      />
    </>
  );
};
