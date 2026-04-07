import { createFileRoute } from '@tanstack/react-router';

import { BracketIsNotOpenYetMessage } from '@/components/errors/BracketIsNotOpenYetMessage';
import { LeaderboardFilters } from '@/components/leaderboard/LeaderboardFilters';
import { SeasonLeaderboardSection } from '@/components/leaderboard/SeasonLeaderboardSection';

import { PageLoader } from '@/elements/PageLoader';

import { useCommonBracketSettings } from '@/hooks/useCommonBracketSettings';

export const Route = createFileRoute(
  '/leaderboard/_leaderboardLayout/$bracketId'
)({
  component: BracketLeaderboardPage,
});

function BracketLeaderboardPage() {
  const { isGetMatchesLoading, isGameAwaitingStart } =
    useCommonBracketSettings();

  if (isGetMatchesLoading) {
    return <PageLoader />;
  }

  if (isGameAwaitingStart) {
    return <BracketIsNotOpenYetMessage page='leaderboard' />;
  }

  return (
    <section className='p-4 md:p-10'>
      <LeaderboardFilters />
      <SeasonLeaderboardSection />
    </section>
  );
}
