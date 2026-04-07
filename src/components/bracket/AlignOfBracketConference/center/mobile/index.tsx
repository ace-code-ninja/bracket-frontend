import { Fragment } from 'react';

import { RoundTitle } from '@/components/bracket/AlignOfBracketConference/components/RoundTitle.tsx';
import { AlignOfBracketConferenceProps } from '@/components/bracket/AlignOfBracketConference/index.tsx';
import { Connectors } from '@/components/bracket/Connectors';
import { MatchItem } from '@/components/bracket/MatchItem/index.tsx';

import { CompetitionSlotsEnum } from '@/enums/competitionSlots.enum';
import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { useSettings } from '@/hooks/useSettings.hook';

import { cn } from '@/lib/utils';

import { BRACKET_PT } from '@/utils/bracket.util';

import { RoundSubtitle } from '../../components/RoundSubtitle';
import WinnerTrophyMobile from '/images/winnerTrophyMobile.svg';

export const MobileCenterAlignOfBracketConference = ({
  conference,
}: AlignOfBracketConferenceProps) => {
  const { isDesktop } = useSettings();
  return (
    <div
      className={cn(
        'flex justify-end pl-[16px]',
        isDesktop ? 'w-full' : 'w-fit'
      )}
    >
      {Object.entries(conference?.rounds)
        ?.reverse()
        ?.map(([slot, matches]) => (
          <Fragment key={slot}>
            {matches?.length ? (
              <>
                <div
                  id={`conference-${conference?.conferenceId}_round-${slot}`}
                  className={cn(BRACKET_PT, 'relative h-full')}
                >
                  <RoundTitle
                    matches={matches}
                    top={slot === CompetitionSlotsEnum.A && '85px'}
                  />
                  <RoundSubtitle matches={matches} />

                  <div className='relative h-full gap-[16px] flex flex-col items-center justify-evenly'>
                    {matches?.map((match, index) => (
                      <Fragment key={match?.matchId}>
                        {match.slot === 'A:1' && (
                          <img
                            alt=''
                            className='absolute left-[50%] transform translate-x-[-50%] z-0'
                            src={WinnerTrophyMobile}
                          />
                        )}
                        <MatchItem
                          align={conference?.align}
                          key={match.matchId}
                          match={match}
                          size={matches?.length}
                          index={index}
                        />
                      </Fragment>
                    ))}
                  </div>
                </div>
                <Connectors
                  align={conference?.align}
                  size={
                    conference?.align === ConferenceAlignEnum.center &&
                    matches?.length <= 1
                      ? 0
                      : Number(matches?.length)
                  }
                />
              </>
            ) : null}
          </Fragment>
        ))}
    </div>
  );
};
