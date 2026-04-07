import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum.ts';

import { cn } from '@/lib/utils.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook';

import { isTeamEliminatedInPreviousRound } from '@/utils/bracket.util.ts';

import { MatchStatsType, MatchType } from '@/@types/api.types.ts';
import { OptionStatusType } from '@/@types/custom.types.ts';
import { featureFlags } from '@/config';

const getWinPoints = (
  optionStatus: OptionStatusType,
  isBracketEnabled: boolean,
  possiblePoints: string,
  match: MatchType | undefined,
  variant: 'home' | 'away',
  foundSelection: { winnerTeamId: string | null } | undefined
): string | null => {
  if (isBracketEnabled && optionStatus === 'selection') {
    return possiblePoints;
  }

  if (!isBracketEnabled && optionStatus === 'incorrect') {
    return '0';
  }

  if (optionStatus === 'winner') {
    return '0'; // no selection made — user earns 0 pts
  }

  if (optionStatus === 'correct') {
    return possiblePoints;
  }

  // Check if user's selected team was eliminated (not in current match)
  if (foundSelection && match) {
    const selectedTeamId = foundSelection.winnerTeamId;
    const currentTeamId = match[`${variant}TeamId`];

    // If user made a selection but the selected team is not in this match, they were eliminated
    if (selectedTeamId && selectedTeamId !== currentTeamId) {
      return '0';
    }
  }

  return null;
};

export const ScoreBlock = ({
  align,
  match,
  variant,
  optionStatus,
  matches,
  foundSelection,
}: {
  match?: MatchType;
  align?: ConferenceAlignEnum;
  optionStatus: OptionStatusType;
  variant: 'home' | 'away';
  matches: MatchType[];
  foundSelection?: { winnerTeamId: string | null };
}) => {
  const { isBracketEnabled } = useMatchesStore();
  if (!match) return null;

  const stats = match?.[`${variant}TeamStats`] ?? {};
  const currentStats = stats.find(
    (stat: MatchStatsType) => stat?.name === match?.roundName
  );

  const teamId = match?.[`${variant}TeamId`];
  const isEliminated = isTeamEliminatedInPreviousRound({
    teamId,
    matches,
    currentMatch: match,
  });

  const possiblePoints = isEliminated
    ? '0'
    : (match?.[`${variant}TeamPossiblePoints`] ?? '--');
  const winPercentage = currentStats?.winPercentage ?? '--';

  // Show score if winner exists
  if (match.winnerTeamId) {
    const score = match.result?.[`${variant}Score`] ?? '--';
    const winPoints = getWinPoints(
      optionStatus,
      isBracketEnabled,
      possiblePoints,
      match,
      variant,
      foundSelection
    );

    const isRightAlign = align === ConferenceAlignEnum.right;
    return (
      <div className={cn('flex gap-1', isRightAlign && 'flex-row-reverse')}>
        <ScoreItem value={score} label='Score' />
        {winPoints === null ? (
          <div className='min-w-[30px] px-[4px] rounded-[2px]' />
        ) : (
          <ScoreItem
            value={winPoints}
            label='Your Pts'
            type='win-points'
            optionStatus={optionStatus}
          />
        )}
      </div>
    );
  }

  // Hide possible points for teams not in userSelections when bracket is closed
  if (!isBracketEnabled && !foundSelection) {
    return null;
  }

  // Show stats by default
  const isRightAlign = align === ConferenceAlignEnum.right;
  return (
    <div className={cn('flex gap-1', isRightAlign && 'flex-row-reverse')}>
      {featureFlags.bracket.showWinPercentage ? (
        <ScoreItem value={winPercentage} label='' />
      ) : (
        <div />
      )}
      <ScoreItem value={possiblePoints} label='Possible points' />
    </div>
  );
};

const ScoreItem = ({
  label,
  optionStatus,
  type,
  value,
}: {
  label: string;
  optionStatus?: OptionStatusType;
  type?: 'win-points';
  value: string;
}) => {
  return (
    <div
      className={cn(
        'dark:bg-white/10 text-center h-[26px] flex flex-col items-center justify-center min-w-[30px] px-[4px] rounded-[2px]'
      )}
      style={{
        borderRadius: '4px',
        background: 'var(--bracket-cell-result-scoring-points-bg)',
        color:
          type === 'win-points' && optionStatus === 'correct'
            ? 'var(--bracket-cell-result-success-scoring-points)'
            : 'var(--bracket-cell-result-text)',
      }}
    >
      <span aria-label={label} className='text-[14px] leading-none font-bold'>
        {value}
      </span>
    </div>
  );
};
