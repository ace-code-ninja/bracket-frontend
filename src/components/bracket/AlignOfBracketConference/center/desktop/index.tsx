import { Fragment, useMemo } from 'react';

import { Logo } from '@/components/Logo';

import { useSettings } from '@/hooks/useSettings.hook';

import { cn } from '@/lib/utils';

import {
  moveArrItemToCenterOfArr,
  transformRoundsGridIntoArray,
} from '@/utils/bracket.util';

import { AlignOfBracketConferenceProps } from '../../../AlignOfBracketConference';
import { RoundTitle } from '../../../AlignOfBracketConference/components/RoundTitle';
import { MatchItem } from '../../../MatchItem';
import { TiebreakerBlock } from '../../../TiebreakerBlock';
import { RoundSubtitle } from '../../components/RoundSubtitle';

export const DesktopCenterAlignOfBracketConference = ({
  conference,
}: AlignOfBracketConferenceProps) => {
  const { isMobile } = useSettings();

  const rounds = useMemo(() => {
    const flattenArr = transformRoundsGridIntoArray(conference?.rounds);
    const foundFinalMatch = flattenArr?.find((x) => x.slot === 'A:1');
    return moveArrItemToCenterOfArr(flattenArr, foundFinalMatch);
  }, [conference?.rounds]);

  if (!rounds.length) return null;

  return (
    <div
      className={cn(
        'relative flex h-fit justify-between pb-[160px] pt-[90px]',
        isMobile ? 'w-fit' : 'w-full'
      )}
    >
      <div className='absolute left-1/2 top-0 mt-[50px] h-[85px] max-w-[150px] -translate-x-1/2'>
        <Logo className='w-full' />
      </div>

      {/* Connectors */}
      <div className='border-r-connector border-y-connector border-l-transparent border-[2px] border-solid rounded-r-[8px] h-auto min-w-[25px] w-[25px]' />
      <div className='bg-connector mt-[175px] h-[2px] min-w-[20px] w-full' />

      {/* Main content */}
      <div className='flex items-center justify-center rounded-[8px] h-fit mb-[80px] mt-[71px] py-[40px] px-[16px] shadow-lg dark:shadow-white/30 dark:bg-black/95'>
        {rounds.map((match, idx) => (
          <Fragment key={match.matchId}>
            <div
              className='relative flex items-center justify-evenly h-full gap-[16px] pt-[30px]'
              id={`conference-${conference?.conferenceId}_round-${match?.slot}`}
            >
              <RoundTitle matches={[match]} top={'-43px'} />
              <RoundSubtitle matches={[match]} top={'5px'} />

              <MatchItem
                align={conference?.align}
                key={match.matchId}
                match={match}
                size={1}
              />
            </div>
            {idx !== rounds?.length - 1 && (
              <div className='bg-connector h-[2px] mt-[30px] w-[50px]' />
            )}
          </Fragment>
        ))}
      </div>
      <div className='bg-connector h-[2px] min-w-[20px] mt-[175px] w-full' />
      <div className='border-l-connector border-y-connector border-r-transparent border-[2px] border-solid rounded-l-[8px] h-auto min-w-[25px] w-[25px]' />

      <TiebreakerBlock />
    </div>
  );
};
