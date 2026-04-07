import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/utils.ts';

import { featureFlags } from '@/config';

export const LeaderBoardHeader = () => {
  const { t } = useTranslation();

  const points = [
    t('leaderboard.FRPoints'),
    t('leaderboard.SRPoints'),
    t('leaderboard.S16Points'),
    t('leaderboard.EEPoints'),
    t('leaderboard.FFPoints'),
    t('leaderboard.CHPoints'),
  ];

  return (
    <div
      className={cn(
        'h-16 grid items-center gap-1 px-1',
        'text-xs font-semibold uppercase border-b-2 border-primary'
      )}
      style={{
        gridTemplateColumns: featureFlags.leaderboard.enablePointsPerRound
          ? '1fr 3fr 6fr 1fr'
          : '1fr 9fr 1fr',
      }}
    >
      <div className='flex justify-center'>{t('leaderboard.rank')}</div>
      <div className='pl-2'>{t('leaderboard.user')}</div>

      {featureFlags.leaderboard.enablePointsPerRound && (
        <div className='grid grid-cols-6 text-center gap-1'>
          {points.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}

      <div className='flex justify-center'>{t('leaderboard.pts')}</div>
    </div>
  );
};
