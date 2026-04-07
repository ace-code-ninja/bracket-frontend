import { League } from '@/@types/api.types.ts';

import { RemoveButton } from '../FriendsLeagueCard/RemoveButton.tsx';
import { ShareLeagueButton } from '../ShareLeagueButton.tsx';
import { RemovePlayerBlock } from './RemovePlayerBlock.tsx';

export const OwnerBlock = ({ league }: { league: League }) => {
  return (
    <div className='bg-grey-50 px-6 py-8 gap-3 grid mt-4'>
      <RemoveButton league={league} />
      <RemovePlayerBlock />
      <ShareLeagueButton league={league} />
    </div>
  );
};
