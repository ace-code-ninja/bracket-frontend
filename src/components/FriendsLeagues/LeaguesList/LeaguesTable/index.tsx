import { useNavigate } from '@tanstack/react-router';
import { ArrowRightIcon } from 'lucide-react';

import { useUserLeagues } from '@/hooks/useUserLeagues.ts';

import { cn } from '@/lib/utils.ts';

export const LeaguesTable = () => {
  const navigate = useNavigate({ from: '/my-leagues' });
  const { leagues } = useUserLeagues();

  const onRowClick = (leagueId: number) => {
    navigate({
      to: `/my-leagues/${leagueId}`,
    });
  };

  return (
    <>
      {/*desktop*/}
      <div
        className={cn('grid bg-[#F2F2F2] p-4 gap-3', 'dark:bg-zinc-800')}
        style={{
          gridTemplateColumns: '1fr 4fr 1fr',
        }}
      >
        <span>Rank</span>
        <span>Pools</span>
      </div>

      {/* Rows */}
      {leagues.map(({ leagueId, rank, title }, idx) => (
        <div
          className={cn(
            'grid p-4 gap-3 cursor-pointer',
            idx % 2 === 0
              ? 'bg-[#E2E2E2] dark:bg-zinc-600'
              : 'bg-[#F2F2F2] dark:bg-zinc-700'
          )}
          style={{
            gridTemplateColumns: '1fr 4fr 1fr',
          }}
          key={leagueId}
          onClick={() => onRowClick(leagueId)}
        >
          <span>{rank ?? '-'}</span>
          <span>{title}</span>
          <div className='flex items-center gap-2 justify-around'>
            <ArrowRightIcon />

            {/*<RemoveButton*/}
            {/*  is_owner={is_owner}*/}
            {/*  leagueId={leagueId}*/}
            {/*  title={title}*/}
            {/*  buttonSize={TABLE_BUTTON_SIZE}*/}
            {/*/>*/}
            {/*{is_owner && (*/}
            {/*  <SettingsLink {...{ leagueId }} size={TABLE_BUTTON_SIZE} />*/}
            {/*)}*/}
          </div>
        </div>
      ))}
    </>
  );
};
