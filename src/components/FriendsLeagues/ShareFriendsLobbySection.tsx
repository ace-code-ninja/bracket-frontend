import { Fragment } from 'react';

//* API
import { Skeleton } from '@/components/ui/skeleton.tsx';

//* Hooks
import { useGTMPageViewTrack } from '@/hooks/GoogleAnalytics/useGTMPageViewTrack';
import { useUserLeagues } from '@/hooks/useUserLeagues.ts';

//* Types
import { League } from '@/@types/api.types';

//* Components
import { FriendsLeagueCard } from './FriendsLeagueCard';
import { ShareMainBlock } from './MainBlock/ShareMainBlock';

export const ShareFriendsLobbySection = () => {
  const { leagues, isFetching } = useUserLeagues();

  //* Google Analytics
  useGTMPageViewTrack();

  return (
    <section className='flex w-full flex-col items-center'>
      <div className='mt-4 grid w-full grid-cols-1 items-center gap-4'>
        {isFetching && <Skeleton className='h-16 w-full' />}
        {!isFetching &&
          leagues?.map((league: League) => (
            <Fragment key={league.leagueId}>
              <FriendsLeagueCard league={league} />
            </Fragment>
          ))}
      </div>

      <ShareMainBlock />
    </section>
  );
};
