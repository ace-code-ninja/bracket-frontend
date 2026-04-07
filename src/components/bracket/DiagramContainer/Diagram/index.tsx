import { Tabs, TabsContent } from '@/components/ui/tabs.tsx';

import { useSettings } from '@/hooks/useSettings.hook.ts';

import { cn } from '@/lib/utils.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

import { AlignOfBracketConference } from '../../AlignOfBracketConference';
import { BracketProgress } from '../../BracketProgress';
import { BracketScore } from '../../BracketScore';
import ConferencesTabs from '../../ConferencesTabs';
import DiagramInteractionButtons from '../../DiagramInteractionButtons';

interface DiagramProps {
  isViewMode: boolean;
}

export const Diagram = ({ isViewMode }: DiagramProps) => {
  const { isMobile } = useSettings();
  const { bracketSetting, conferences, tabIndex, selectedConferenceId } =
    useMatchesStore();

  return selectedConferenceId ? (
    <div className='relative shadow-lg rounded-md flex items-center mx-auto w-screen md:w-full'>
      <Tabs
        defaultValue={`conference-${conferences?.[tabIndex]?.conferenceId}`}
        className='w-full overflow-x-scroll'
        value={`conference-${conferences?.[tabIndex]?.conferenceId}`}
        style={{
          background: bracketSetting?.theme?.backgroundUrl
            ? `url(${bracketSetting.theme.backgroundUrl})`
            : 'transparent',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          aria-hidden='true'
          className='w-full h-full bg-white/80 dark:bg-black/70 absolute top-0 left-0 z-10'
        />

        <div className='relative z-30'>
          <BracketScore isViewMode={isViewMode} />
          <ConferencesTabs />

          {isMobile && <BracketProgress />}

          <DiagramInteractionButtons
            variant={isMobile ? 'mobile' : 'desktop'}
          />

          {conferences?.map((conference) => (
            <div
              className='overflow-x-auto w-full'
              id={`conference-${conference?.conferenceId}`}
              key={conference?.conferenceId}
            >
              <TabsContent
                data-testid={`conference-${conference?.conferenceId}`}
                value={`conference-${conference?.conferenceId}`}
                className='pb-6 px-0 w-full min-h-[400px]'
              >
                <AlignOfBracketConference conference={conference} />
              </TabsContent>
            </div>
          ))}

          {!isMobile && <BracketProgress />}
        </div>
      </Tabs>
    </div>
  ) : (
    <div className='flex justify-center items-center h-full min-h-20'>
      <h3>Waiting on contest data...</h3>
    </div>
  );
};
