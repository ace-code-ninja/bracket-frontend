import { createFileRoute } from '@tanstack/react-router';

import { BracketIsNotOpenYetMessage } from '@/components/errors/BracketIsNotOpenYetMessage';
import { SeasonLeaderboardSection } from '@/components/leaderboard/SeasonLeaderboardSection';

import { PageLoader } from '@/elements/PageLoader/index.tsx';

import { useCommonBracketSettings } from '@/hooks/useCommonBracketSettings';

export const Route = createFileRoute('/leaderboard/_leaderboardLayout/overall')(
  {
    component: OverallLeaderboardPage,
  }
);

function OverallLeaderboardPage() {
  const { isGetMatchesLoading, isGameAwaitingStart } =
    useCommonBracketSettings();

  if (isGetMatchesLoading) {
    return <PageLoader />;
  }

  if (isGameAwaitingStart) {
    return <BracketIsNotOpenYetMessage page='leaderboard' />;
  }

  return <SeasonLeaderboardSection />;
}
