import { useState } from 'react';

import { Info } from 'lucide-react';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { useSettings } from '@/hooks/useSettings.hook';

import { cn } from '@/lib/utils';

import { getContrastColor } from '@/utils/color.util';
import { isExist } from '@/utils/common.util.ts';

import { MatchType, RealTeamType } from '@/@types/api.types.ts';
import { OptionStatusType } from '@/@types/custom.types';

import {
  useFindSelection,
  useSelections,
} from '../../../../hooks/useSelections';
import { useMatchesStore } from '../../../../store/redux/hooks/useMatchesStore.hook';
import { findSelectedTeam } from '../../../../utils/bracket/findSelectedTeam';
import { RealTeamBadge } from './RealTeamBadge';

const DEFAULT_CORRECT_COLOR = '#C0E700';

export const TeamBlock = (props: {
  align?: ConferenceAlignEnum;
  isBracketEnabled: boolean;
  match?: MatchType;
  realTeamOptStatus?: OptionStatusType;
  variant: 'home' | 'away';
  userWrongPick?: {
    teamName: string | null;
    teamRank: string | number | null;
  } | null;
}) => {
  console.log('🚀 ~> TeamBlock:', props.match?.slot, props);
  const {
    align,
    isBracketEnabled,
    match,
    realTeamOptStatus,
    variant,
    userWrongPick,
  } = props;

  const { isMobile } = useSettings();
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);

  const correctColor = DEFAULT_CORRECT_COLOR;

  const isSwapped = !isBracketEnabled && !!userWrongPick?.teamName;

  // Get team data based on variant
  const realTeam: RealTeamType =
    variant === 'home'
      ? {
          teamId: match?.homeTeamId,
          teamName: match?.homeTeamName,
          teamLogo: match?.homeTeamLogo,
          teamRank: match?.homeTeamRank,
          teamInfo: match?.homeTeamInfo,
          isWinner: match?.winnerTeamId === match?.homeTeamId,
        }
      : {
          teamId: match?.awayTeamId,
          teamName: match?.awayTeamName,
          teamLogo: match?.awayTeamLogo,
          teamRank: match?.awayTeamRank,
          teamInfo: match?.awayTeamInfo,
          isWinner: match?.winnerTeamId === match?.awayTeamId,
        };

  // Check if this team is the selected one
  const isSelected = match?.selectedTeamId === realTeam?.teamId;

  // Primary display content - use selectedTeam data
  const displayTeam = isSelected ? match?.selectedTeam : realTeam;

  const teamId = realTeam?.teamId ?? null;
  const displayRank = isSwapped
    ? userWrongPick!.teamRank
    : (displayTeam?.teamRank ?? null);
  const displayName = isSwapped
    ? (userWrongPick!.teamName ?? '')
    : (displayTeam?.teamName ?? '');
  const displayLogo = isSwapped ? null : (displayTeam?.teamLogo ?? null);

  const showWinBadge = !isBracketEnabled && teamId === match?.winnerTeamId;

  const teamInfo = realTeam?.teamInfo ?? null;
  const hasTeamInfo = isExist(teamInfo);

  const isRightAlign = align === ConferenceAlignEnum.right;
  const absoluteHorizontalClass = isRightAlign ? 'right-[28px]' : 'left-[28px]';

  return (
    <div data-testid={teamId || ''} className='relative flex flex-col'>
      <div
        className={cn(
          'flex items-center gap-1',
          isRightAlign && 'flex-row-reverse'
        )}
      >
        <span className='font-bold min-w-[6px]'>{displayRank}</span>
        {displayLogo && (
          <img
            alt={displayName}
            className='h-[17px] w-[17px] rounded-full'
            src={displayLogo}
          />
        )}
        <p className={cn('line-clamp-1 text-[12px] font-semibold')}>
          {displayName}
        </p>
        {!isSwapped && hasTeamInfo && (
          <TooltipProvider>
            <Tooltip open={isMobile ? isTooltipOpen : undefined}>
              <TooltipTrigger asChild>
                <button
                  className='shrink-0 p-0 h-4 w-4 rounded-full hover:text-accent/90 transition-colors flex items-center justify-center'
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isMobile) {
                      setIsTooltipOpen(!isTooltipOpen);
                    }
                  }}
                  aria-label={`Team info for ${displayName}`}
                >
                  <Info className='h-3.5 w-3.5' />
                </button>
              </TooltipTrigger>
              <TooltipContent side='top' className='max-w-xs'>
                {teamInfo}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        {showWinBadge && (
          <span
            className='shrink-0 text-[8px] font-bold leading-none px-[3px] py-[1px] rounded-[3px]'
            style={{
              backgroundColor: correctColor,
              color: getContrastColor(correctColor),
            }}
          >
            WIN
          </span>
        )}
      </div>

      {/* Show real team from API only if it differs from displayed team */}
      {isSwapped && match && realTeam && match.roundId !== 1 && (
        <RealTeamBadge
          realTeam={{
            ...realTeam,
            isWinner:
              realTeamOptStatus === 'correct' || realTeamOptStatus === 'winner',
          }}
          variant={variant}
          isRightAlign={isRightAlign}
        />
      )}

      {/* Show RealTeamBadge only when displayed team differs from real team */}
      {!isSwapped &&
        realTeam &&
        match?.roundId !== 1 &&
        displayTeam?.teamId !== realTeam.teamId && (
          <RealTeamBadge
            realTeam={realTeam}
            variant={variant}
            isRightAlign={isRightAlign}
          />
        )}

      {/* Non-swapped: keep existing wrong-pick ghost */}
      {!isSwapped && userWrongPick?.teamName && (
        <p
          className={cn(
            'absolute line-clamp-1 text-[9px] font-normal w-28',
            absoluteHorizontalClass,
            variant === 'home' ? 'bottom-6' : 'top-6',
            'bg-select text-select-content px-[3px] rounded-[4px]'
          )}
        >
          {userWrongPick.teamName}
        </p>
      )}
    </div>
  );
};
