import { useGetUserLeaderboardPositionQuery } from '@/api/leaderboard/getUserPosition';

import { LeaderBoardItem } from '@/components/leaderboard/LeaderBoardItem';
import { SkeletonLeaderBoardItem } from '@/components/leaderboard/SkeletonLeaderBoardItem.tsx';

interface UserPositionProps {
  bracketId: string;
}

export const UserPosition = ({ bracketId }: UserPositionProps) => {
  // Get User Leaderboard Position for Tournament Leaderboard
  const { data, isLoading, isSuccess } =
    useGetUserLeaderboardPositionQuery(bracketId);

  return isLoading ? (
    <SkeletonLeaderBoardItem variant='current' />
  ) : isSuccess ? (
    <LeaderBoardItem variant='current' {...data} />
  ) : null;
};
