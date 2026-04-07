import { createFileRoute } from '@tanstack/react-router';

import { LeaguesList } from '@/components/FriendsLeagues/LeaguesList/index.tsx';
import { MainBlock } from '@/components/FriendsLeagues/MainBlock/index.tsx';

export const Route = createFileRoute('/my-leagues/_leaguesLayout/all')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <MainBlock />

      <div className='my-10'>
        <LeaguesList />
      </div>
    </>
  );
}
