import { Trophy } from 'lucide-react';

import { RemoveUserButton } from '@/components/FriendsLeagues/LeaderBoard/RemoveUserButton.tsx';

import { useFriendsLeague } from '@/hooks/useFriendsLeague.ts';
import { useJWT } from '@/hooks/useJWT.hook.ts';
import { useLeaderboardNameConfig } from '@/hooks/useLeaderboardNameConfig.ts';

import { cn } from '@/lib/utils';

import { formatLeaderboardDisplayName } from '@/utils/leaderboardDisplayName.util.ts';

import { featureFlags } from '@/config';

import { LeaderBoardItemProps } from '.';

export const RowUI = ({ index, ...leaderboardItem }: LeaderBoardItemProps) => {
  const { isRemovePlayerMode } = useFriendsLeague();
  const { userId } = useJWT();
  const isCurrentUser = leaderboardItem.userId === userId;
  const { useRealNamesForCustomer } = useLeaderboardNameConfig();
  const displayName = formatLeaderboardDisplayName(
    leaderboardItem,
    useRealNamesForCustomer
  );

  return (
    <>
      <div
        className={cn(
          'h-16 grid w-full items-center gap-1 px-1 text-xs md:text-base border-b border-black',
          index % 2 === 0 ? 'bg-leaderboard-row' : 'bg-leaderboard-row/90',
          isCurrentUser &&
            'bg-leaderboard-userRow text-leaderboard-userRowText font-semibold'
        )}
        style={{
          gridTemplateColumns: featureFlags.leaderboard.enablePointsPerRound
            ? '1fr 3fr 6fr 1fr'
            : '1fr 9fr 1fr',
        }}
      >
        <div className='flex justify-center'>
          {isRemovePlayerMode ? (
            <RemoveUserButton
              userId={leaderboardItem.userId}
              username={leaderboardItem.username}
            />
          ) : (
            <span>{leaderboardItem.rank}</span>
          )}
        </div>

        <div className='flex h-full flex-1 items-center gap-2 py-1'>
          <WinnerIcon
            isFinished={leaderboardItem.isCurrentTournamentEnded}
            rank={Number(leaderboardItem.rank)}
          />
          <span className='break-all'>{displayName}</span>
        </div>

        {featureFlags.leaderboard.enablePointsPerRound && (
          <div className='grid grid-cols-6 gap-1 text-center'>
            <span>{leaderboardItem.FRPoints ?? '--'}</span>
            <span>{leaderboardItem.SRPoints ?? '--'}</span>
            <span>{leaderboardItem.S16Points ?? '--'}</span>
            <span>{leaderboardItem.EEPoints ?? '--'}</span>
            <span>{leaderboardItem.FFPoints ?? '--'}</span>
            <span>{leaderboardItem.CHPoints ?? '--'}</span>
          </div>
        )}

        <span className={cn('font-bold text-center')}>
          {leaderboardItem.points}
        </span>
      </div>
    </>
  );
};

const WinnerIcon = ({
  isFinished,
  rank,
}: {
  isFinished?: boolean;
  rank: number;
}) => {
  if (!isFinished) return null;
  return (
    <div>
      {rank === 1 && <Trophy className='h-4 w-4 text-leaderboard-gold' />}
      {rank === 2 && <Trophy className='h-4 w-4 text-leaderboard-silver' />}
      {rank === 3 && <Trophy className='h-4 w-4 text-leaderboard-bronze' />}
    </div>
  );
};
