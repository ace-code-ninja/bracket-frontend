import { Fragment } from 'react';

import { env } from '@/config/env';

import { cn } from '@/lib/utils';

import { BRACKET_PT } from '@/utils/bracket.util.ts';

import { AlignOfBracketConferenceProps } from '..';
import { Connectors } from '../../Connectors';
import { MatchItem } from '../../MatchItem';
import { RoundSubtitle } from '../components/RoundSubtitle.tsx';
import { RoundTitle } from '../components/RoundTitle.tsx';

export const LeftAlignOfBracketConference = ({
  conference,
}: AlignOfBracketConferenceProps) => {
  return (
    <div className='flex justify-end pl-4 w-fit'>
      {Object.entries(conference?.rounds)
        ?.reverse()
        ?.map(([slot, matches]) => (
          <Fragment key={slot}>
            {!matches?.length ? null : (
              <>
                <div
                  className={cn('relative h-full', BRACKET_PT)}
                  id={`conference-${conference?.conferenceId}_round-${slot}`}
                >
                  {env.DEBUG_MODE && (
                    <div className='absolute top-0 left-0 z-10 bg-red-500 text-white text-xs p-2'>
                      DEBUG:{' '}
                      {`conference-${conference?.conferenceId}_round-${slot}`}
                    </div>
                  )}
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
                <Connectors
                  align={conference?.align}
                  size={Number(matches?.length)}
                />
              </>
            )}
          </Fragment>
        ))}
    </div>
  );
};
