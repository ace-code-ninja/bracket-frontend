import { TabsList, TabsTrigger } from '@/components/ui/tabs.tsx';

import { useTranslateData } from '@/hooks/useTranslateData.hook.ts';

import { cn } from '@/lib/utils.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { StoreConferenceType } from '@/@types/custom.types.ts';

const ConferencesTabs = () => {
  const { selectedCompetition: competition } = useGameStore();
  const translate = useTranslateData();
  const {
    bracketSetting,
    conferences,
    tabIndex,
    setTabIndex,
    setSelectedConferenceId,
  } = useMatchesStore();

  const onTabChange = (index: number) => {
    setSelectedConferenceId({
      competition,
      data: conferences?.[index]?.conferenceId,
    });
    setTabIndex({ competition, data: index });
  };

  return (
    <div className={cn('flex justify-center bg-navigation rounded-t-md py-2')}>
      <TabsList className='flex flex-wrap'>
        {conferences.map((conference: StoreConferenceType) => {
          const currentTab = conferences.indexOf(conference);
          return (
            <TabsTrigger
              key={conference.conferenceId}
              value={`conference-${conference?.conferenceId}`}
              onClick={() => onTabChange(currentTab)}
              className={cn(
                'rounded-none uppercase border-b-2',
                tabIndex === currentTab && 'font-bold'
              )}
              style={{
                borderColor:
                  tabIndex === currentTab
                    ? bracketSetting?.theme?.primaryColor
                    : 'transparent',
                color:
                  tabIndex === currentTab
                    ? bracketSetting?.theme?.primaryColor
                    : 'inherit',
              }}
            >
              {translate(conference, 'name')}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </div>
  );
};

export default ConferencesTabs;
