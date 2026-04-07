import { useParams } from '@tanstack/react-router';

import { useGetBracketLeaderboardQuery } from '@/api/leaderboard/getBracketLeaderboard';

import { LeaderboardComponent } from '@/components/leaderboard/Leaderboard.component.tsx';

import { useGTMPageViewTrack } from '@/hooks/GoogleAnalytics/useGTMPageViewTrack';

export const SeasonLeaderboardSection = () => {
  const { bracketId } = useParams({
    from: '/leaderboard/_leaderboardLayout/$bracketId',
  });

  //* Google Analytics
  useGTMPageViewTrack();

  // Get Leaderboard
  const {
    data: leaderboardData,
    isLoading: isLeaderboardLoading,
    isSuccess: isLeaderboardSuccess,
    isFetchingNextPage: isLeaderFetchingNextPage,
    hasNextPage: hasLeaderboardNextPage,
    fetchNextPage: fetchNextLeaderboardPage,
  } = useGetBracketLeaderboardQuery(bracketId);

  // Handle fetching next page with rate limiting
  const handleFetchNextPage = async () => {
    if (!hasLeaderboardNextPage || isLeaderFetchingNextPage) {
      return;
    }
    await fetchNextLeaderboardPage();
  };

  if (isLeaderboardLoading) {
    return (
      <div className='py-20 text-center'>
        <h1 className='text-3xl font-bold sm:text-5xl mb-4'>
          Calculating Scores...
        </h1>
        <p className='text-muted-foreground'>
          Please wait while we update the leaderboard
        </p>
      </div>
    );
  }

  return (
    <LeaderboardComponent
      data={leaderboardData?.leaderboard || []}
      isLeaderboardLoading={false}
      isLeaderboardSuccess={isLeaderboardSuccess}
      isLeaderFetchingNextPage={isLeaderFetchingNextPage}
      hasLeaderboardNextPage={hasLeaderboardNextPage}
      fetchNextLeaderboardPage={handleFetchNextPage}
      isCurrentTournamentEnded={false}
      variant='season'
    />
  );
};
