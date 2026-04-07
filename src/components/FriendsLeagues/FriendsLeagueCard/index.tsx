import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { AddUserButton } from '@/components/FriendsLeagues/FriendsLeagueCard/AddUserButton.tsx';
import { RemoveButton } from '@/components/FriendsLeagues/FriendsLeagueCard/RemoveButton.tsx';

import { useJWT } from '@/hooks/useJWT.hook.ts';
import { useTranslateData } from '@/hooks/useTranslateData.hook.ts';

import { cn } from '@/lib/utils.ts';

import { League } from '@/@types/api.types';

export const FriendsLeagueCard = ({ league }: { league: League }) => {
  const { t } = useTranslation();
  const translate = useTranslateData();
  const { userId } = useJWT();
  const { ownerUserId } = league;
  const isOwner = ownerUserId === userId;

  const imgLeague = translate(league, 'league_image');
  return (
    <div className='h-full w-full rounded-lg bg-select'>
      {/* Card Color */}
      <div
        className={cn('h-full w-full gap-2 rounded-lg bg-primary-darker p-4')}
      >
        {/* Card Status & Buttons */}
        <div className='grid grid-cols-8 gap-2'>
          <div className='flex'>
            {isOwner && <AddUserButton league={league} />}
          </div>
          <div className='col-span-6 flex justify-center'>
            {imgLeague ? (
              <img
                alt={league.title}
                src={imgLeague}
                style={{
                  maxWidth: '100%',
                  objectFit: 'contain',
                }}
              />
            ) : (
              <h2 className='relative text-center font-gobold text-3xl uppercase'>
                {league.title}
              </h2>
            )}
          </div>

          <div className='flex w-full justify-end'>
            {isOwner && <RemoveButton league={league} />}
          </div>
        </div>

        <Link
          to={`/leaderboard/$bracketId`}
          params={{ bracketId: league.leagueId }}
        >
          <button className='mx-auto mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#0000004C] px-4 py-2 text-white hover:bg-[#00000099]'>
            <span>{t('leaderboard.leaderboard')}</span>
          </button>
        </Link>
      </div>
    </div>
  );
};
