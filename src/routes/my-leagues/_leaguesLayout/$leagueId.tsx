import { useMemo } from 'react';

import { Link, createFileRoute } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import { z } from 'zod';

import { useTournamentLeaderboard } from '@/api/leagues/leagueId/tournaments/tournamentId/getLeaderboard.ts';

import { JoinLeagueButton } from '@/components/FriendsLeagues/MainBlock/JoinLeagueButton.tsx';
import { OwnerBlock } from '@/components/FriendsLeagues/OwnerBlock/index.tsx';
import { LeaderBoardHeader } from '@/components/leaderboard/LeaderBoardHeader.tsx';
import { LeaderBoardItem } from '@/components/leaderboard/LeaderBoardItem';
import { SkeletonLeaderBoardItem } from '@/components/leaderboard/SkeletonLeaderBoardItem.tsx';

import { InfinityList } from '@/elements/InfinityList/index.tsx';

import { useJWT } from '@/hooks/useJWT.hook.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { LeaderboardItemData, League } from '@/@types/api.types.ts';

export const Route = createFileRoute('/my-leagues/_leaguesLayout/$leagueId')({
  component: RouteComponent,
  params: {
    leagueId: z.string().min(1),
  },
});

function RouteComponent() {
  const { selectedCompetition: competition } = useGameStore();

  const { leagueId } = Route.useParams();
  const { userId } = useJWT();

  const { data, isLoading } = useTournamentLeaderboard({
    leagueId: Number(leagueId),
    tournamentId: 1,
    competition,
  });

  const leaderboard = useMemo(() => data?.leaderboard || [], [data]);
  const league = useMemo(() => data?.league ?? {}, [data]) as League;

  // Check if my user is the league owner
  const isOwner = league.ownerUserId === userId;

  // Check if my user is in the league
  const isUserInLeague = useMemo(
    () => !!leaderboard.find((usr) => usr.userId === userId),
    [leaderboard, userId]
  );

  return (
    <div className='py-4 space-y-4'>
      <div className='grid grid-cols-3'>
        <div className='flex items-center justify-start'>
          <Link to={`/my-leagues`}>
            <ArrowLeftIcon />
          </Link>
        </div>
        <div className='flex items-center justify-center'>
          <h2 className='text-center text-xl'>{league.title}</h2>
        </div>

        {/* Show Join League Button if user is not in the league */}
        {!isUserInLeague && <JoinLeagueButton variant='link' />}
      </div>

      <div className='px-2'>
        <LeaderBoardHeader />

        {/*<UserPosition contestId={activeContestLeaderboardId} />*/}

        <InfinityList
          className='grid'
          data={leaderboard}
          fetchNextPage={() => {}}
          hasNextPage={false}
          isFetchingNextPage={false}
          isLoading={isLoading}
          renderItemComponent={(
            leaderboardItem: LeaderboardItemData & { index: number }
          ) => <LeaderBoardItem {...leaderboardItem} />}
          SkeletonComponent={<SkeletonLeaderBoardItem />}
        />
      </div>

      {/* Show Owner Block if user is the league owner */}
      {isOwner && <OwnerBlock league={league} />}
    </div>
  );
}
