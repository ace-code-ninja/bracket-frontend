import { Fragment } from 'react';

import { RoundTitle } from '@/components/bracket/AlignOfBracketConference/components/RoundTitle.tsx';
import { AlignOfBracketConferenceProps } from '@/components/bracket/AlignOfBracketConference/index.tsx';
import { Connectors } from '@/components/bracket/Connectors';
import { MatchItem } from '@/components/bracket/MatchItem/index.tsx';

import { cn } from '@/lib/utils';

import { BRACKET_PT } from '@/utils/bracket.util';

import { RoundSubtitle } from '../components/RoundSubtitle';

export const RightAlignOfBracketConference = ({
  conference,
}: AlignOfBracketConferenceProps) => {
  return (
    <div className='flex justify-end pr-4 w-fit'>
      {Object.entries(conference?.rounds)?.map(([slot, matches]) => (
        <Fragment key={slot}>
          {matches?.length ? (
            <>
              <Connectors
                align={conference?.align}
                size={Number(matches?.length)}
              />
              <div
                className={cn('relative h-full', BRACKET_PT)}
                id={`conference-${conference?.conferenceId}_round-${slot}`}
              >
                <RoundTitle matches={matches} />
                <RoundSubtitle matches={matches} align={conference?.align} />

                <div className='flex items-center flex-col justify-evenly gap-[16px] h-full'>
                  {matches?.map((match, index) => (
                    <MatchItem
                      align={conference?.align}
                      key={match.matchId}
                      match={match}
                      size={matches?.length}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </Fragment>
      ))}
    </div>
  );
};
