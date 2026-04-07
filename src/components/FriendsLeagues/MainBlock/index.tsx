import { useTranslation } from 'react-i18next';

import { CreateButton } from './CreateButton.tsx';
import { JoinLeagueButton } from './JoinLeagueButton.tsx';

export const MainBlock = () => {
  //* Translations
  const { t } = useTranslation();

  return (
    <>
      <div className='mt-4 p-4'>
        <h2 className='text-lg text-center mx-6 mt-4'>
          {t('friendsLeagues.createPrivateLeaderboard')}
        </h2>
        <div className='mt-4 grid items-center gap-3'>
          <JoinLeagueButton />
          <CreateButton />
        </div>
      </div>
      <p className='ml-4 mt-2 text-center font-bold'>
        {t('friendsLeagues.youCanJoinOrCreate10Leagues')}
      </p>
    </>
  );
};
