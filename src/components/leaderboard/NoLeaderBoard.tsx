import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

function LeaderBoardMessage({
  variant = 'season',
}: {
  readonly variant?: 'today' | 'week' | 'month' | 'season';
}) {
  const { t } = useTranslation();

  switch (variant) {
    case 'today':
      return (
        <p className='mt-6 leading-7'>
          {t('leaderboard.noLeaderBoard.todayMessage')}
        </p>
      );
    case 'week':
      return (
        <p className='mt-6 leading-7'>
          {t('leaderboard.noLeaderBoard.weekMessage')}
        </p>
      );
    case 'month':
      return (
        <p className='mt-6 leading-7'>
          {t('leaderboard.noLeaderBoard.monthMessage')}
        </p>
      );
    case 'season':
    default:
      return (
        <p className='mt-6 leading-7'>
          {t('leaderboard.noLeaderBoard.seasonMessage')}
        </p>
      );
  }
}

export const NoLeaderBoard = ({
  variant,
  isLoading = false,
}: {
  variant: 'today' | 'week' | 'month' | 'season';
  isLoading?: boolean;
}) => {
  const { t } = useTranslation();

  if (isLoading) return null;

  return (
    <div className='mb-6 text-center'>
      <h1 className='mt-4 text-3xl font-bold sm:text-5xl'>
        {t('leaderboard.noLeaderBoard.title')}
      </h1>
      <LeaderBoardMessage variant={variant} />
      <div className='mt-10 flex items-center justify-center gap-x-6'>
        <Link
          to='/'
          className='rounded-lg bg-primary text-black px-4 py-2 transition-all ease-in hover:bg-primary/90 active:bg-primary/90'
        >
          {t('leaderboard.noLeaderBoard.goToLobby')}
        </Link>
      </div>
    </div>
  );
};
