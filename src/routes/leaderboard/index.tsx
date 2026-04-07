import { useEffect } from 'react';

import { createFileRoute, useNavigate } from '@tanstack/react-router';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets';

import { PageLoader } from '@/elements/PageLoader';

const LeaderboardIndex = () => {
  const navigate = useNavigate();
  const { data: brackets, isLoading } = useGetBracketsQuery();

  useEffect(() => {
    if (!isLoading && brackets && brackets.length > 0) {
      const firstBracket = brackets[0];
      navigate({
        to: `/leaderboard/$bracketId`,
        params: { bracketId: firstBracket.id },
      });
    }
  }, [brackets, isLoading, navigate]);

  if (isLoading) {
    return <PageLoader />;
  }

  if (!brackets || brackets.length === 0) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <p>No brackets available</p>
      </div>
    );
  }

  return null;
};

export const Route = createFileRoute('/leaderboard/')({
  component: LeaderboardIndex,
});
