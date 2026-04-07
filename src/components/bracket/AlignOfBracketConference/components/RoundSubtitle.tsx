import { BracketTournamentTypeEnum } from '@/enums/bracketTournamentType.enum';
import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { useBracketSettings } from '@/hooks/useBracketSettings';

import { cn } from '@/lib/utils';

import { roundSubTitleOffsetTop } from '@/utils/bracket.util';

import { MatchType } from '@/@types/api.types';
import { featureFlags } from '@/config';

interface RoundSubtitleProps {
  align: ConferenceAlignEnum;
  matches: MatchType[];
  top?: string | false;
}

export const RoundSubtitle = ({ align, matches, top }: RoundSubtitleProps) => {
  const ifAnyMatchHasWinner = matches.some((match) => match.winnerTeamId);
  const { tournamentType } = useBracketSettings();
  const isNHLPlayOff = tournamentType === BracketTournamentTypeEnum.NHLPlayOff;

  return (
    <div
      className='absolute left-0 right-0'
      style={{
        top: top || roundSubTitleOffsetTop[matches.length],
      }}
    >
      <div
        className={cn(
          'flex items-center h-4 text-[10px] text-muted-foreground uppercase mb-2 px-1',
          align === ConferenceAlignEnum.right && 'flex-row-reverse'
        )}
      >
        <span className='w-[30px]'>Seed</span>
        <span className='flex-1'></span>
        <span className='w-[36px] text-center'>
          {ifAnyMatchHasWinner
            ? isNHLPlayOff
              ? 'Series'
              : 'Score'
            : featureFlags.bracket.showWinPercentage
              ? 'Win %'
              : null}
        </span>
        <span className='w-[29px] text-center'>
          {ifAnyMatchHasWinner ? 'Your Pts' : 'Pts'}
        </span>
      </div>
    </div>
  );
};
