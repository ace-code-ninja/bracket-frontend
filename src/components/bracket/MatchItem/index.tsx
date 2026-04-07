import { useCallback, useMemo } from 'react';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum.ts';

import { useModals } from '@/hooks/useModals.ts';
import { useSettings } from '@/hooks/useSettings.hook.ts';

import { cn } from '@/lib/utils';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useAuthStore } from '@/store/zustand/useAuth.store.ts';

import {
  getOptionStatusByTeamId,
  getUserWrongPickForSlot,
  matchItemEvery2nMb,
  matchItemEvery2nMt,
  matchItemMb,
  matchItemMt,
} from '@/utils/bracket.util.ts';

import { MatchType } from '@/@types/api.types.ts';
import { OptionStatusType } from '@/@types/custom.types.ts';

import { AwayTeam } from './AwayTeam/index.tsx';
import { HomeTeam } from './HomeTeam/index.tsx';

interface MatchItemProps {
  match: MatchType;
  size: number;
  align: ConferenceAlignEnum;
}

export interface TeamProps {
  align: ConferenceAlignEnum;
  isBracketEnabled: boolean;
  foundSelection?: { winnerTeamId: string | null };
  optionStatus: OptionStatusType;
  match: MatchType | undefined;
  matches: MatchType[];
  userWrongPick?: {
    teamName: string | null;
    teamRank: string | number | null;
  } | null;

  onClick(): void;
}

export const MatchItem = ({
  match,
  size,
  align,
  index = 0,
}: MatchItemProps & { index?: number }) => {
  const { auth } = useAuthStore();
  const { isMobile } = useSettings();
  const {
    selections,
    setSelection,
    initialMatches,
    initialSelections,
    isBracketEnabled,
    matches,
  } = useMatchesStore();
  const { setIsLoginModalOpen } = useModals();

  const isFinalConference = align === ConferenceAlignEnum.center;

  // Resolve the canonical matchId from initialMatches using slot + conferenceId.
  // This handles cases where the matchId stored in conferences (after
  // FILL_MATCHES_BY_PREDEFINED_SELECTIONS) may diverge from the matchId stored
  // in initialSelections (which always reflects the original API value).
  const canonicalMatchId = useMemo(() => {
    if (!match?.slot || match?.conferenceId == null) return match?.matchId;
    const initial = initialMatches.find(
      (m) => m.slot === match.slot && m.conferenceId === match.conferenceId
    );
    return initial?.matchId ?? match?.matchId;
  }, [initialMatches, match?.matchId, match?.slot, match?.conferenceId]);

  const foundCurrentSelection = useCallback(
    (teamId: string | null) => {
      // When bracket is closed use initialSelections (submitted picks) — selections
      // can diverge and lose earlier-round entries after bracket lock processing.
      const pool = isBracketEnabled ? selections : initialSelections;

      // Primary lookup by matchId + winnerTeamId (fast path, works when IDs align)
      const byMatchId = pool?.find(
        (selection) =>
          selection?.winnerTeamId === teamId &&
          selection?.matchId === match?.matchId
      );
      if (byMatchId) return byMatchId;

      // Fallback (closed bracket): use the canonical matchId resolved via
      // slot + conferenceId in initialMatches. Ensures we find the selection
      // even when the matchId in conferences has diverged from the one in
      // initialSelections after fill processing.
      if (!isBracketEnabled && canonicalMatchId !== match?.matchId) {
        return pool?.find(
          (selection) =>
            selection?.winnerTeamId === teamId &&
            selection?.matchId === canonicalMatchId
        );
      }

      return undefined;
    },
    [
      match?.matchId,
      canonicalMatchId,
      selections,
      initialSelections,
      isBracketEnabled,
    ]
  );

  const foundMatchInInitialMatches = useMemo(
    () =>
      initialMatches.find(
        (x) => x.matchId === canonicalMatchId || x.matchId === match?.matchId
      ),
    [initialMatches, canonicalMatchId, match?.matchId]
  );

  const userWrongPickHome = useMemo(
    () =>
      !isBracketEnabled
        ? getUserWrongPickForSlot({
            slot: match?.slot,
            conferenceId: match?.conferenceId,
            variant: 'home',
            initialMatches,
            initialSelections,
            currentTeamId: match?.homeTeamId,
          })
        : null,
    [isBracketEnabled, match, initialMatches, initialSelections]
  );

  const userWrongPickAway = useMemo(
    () =>
      !isBracketEnabled
        ? getUserWrongPickForSlot({
            slot: match?.slot,
            conferenceId: match?.conferenceId,
            variant: 'away',
            initialMatches,
            initialSelections,
            currentTeamId: match?.awayTeamId,
          })
        : null,
    [isBracketEnabled, match, initialMatches, initialSelections]
  );

  const optionStatus = useCallback(
    (teamId: string | null): OptionStatusType =>
      getOptionStatusByTeamId({
        teamId,
        isEnabled: isBracketEnabled,
        match,
        foundSelection: foundCurrentSelection(teamId),
        foundMatchInInitialMatches,
      }),
    [isBracketEnabled, match, foundCurrentSelection, foundMatchInInitialMatches]
  );

  const isFinalAndNotMobile = isFinalConference && !isMobile;

  const handleTeamClick = (winnerTeamId: string | null) => {
    if (!auth) return setIsLoginModalOpen(true);
    if (!isBracketEnabled) return;

    setSelection({
      matchId: match?.matchId,
      winnerTeamId,
    });
  };

  // Calculate margins based on even/odd index (like Chakra _even/_odd)
  const isEven = index % 2 === 1; // 0-indexed, odd index = even element (2nd, 4th, etc.)
  const marginTop = isFinalAndNotMobile
    ? '0'
    : isEven
      ? matchItemEvery2nMt[size]
      : matchItemMt[size];
  const marginBottom = isFinalAndNotMobile
    ? '0'
    : isEven
      ? matchItemEvery2nMb[size]
      : matchItemMb[size];

  return (
    <div
      className={cn(
        'flex items-center bg-connector relative rounded-[4px] z-[1] w-[250px] lg:w-[231px]'
      )}
      style={{
        marginTop,
        marginBottom,
      }}
    >
      <div className='flex flex-col gap-0.5 text-xs w-full'>
        <HomeTeam
          align={align}
          foundSelection={
            foundCurrentSelection(match?.homeTeamId) as
              | { winnerTeamId: string | null }
              | undefined
          }
          isBracketEnabled={isBracketEnabled}
          match={match}
          matches={matches}
          onClick={() => handleTeamClick(match?.homeTeamId)}
          optionStatus={optionStatus(match?.homeTeamId)}
          userWrongPick={userWrongPickHome}
        />
        <AwayTeam
          align={align}
          foundSelection={
            foundCurrentSelection(match?.awayTeamId) as
              | { winnerTeamId: string | null }
              | undefined
          }
          isBracketEnabled={isBracketEnabled}
          match={match}
          matches={matches}
          onClick={() => handleTeamClick(match?.awayTeamId)}
          optionStatus={optionStatus(match?.awayTeamId)}
          userWrongPick={userWrongPickAway}
        />
      </div>
    </div>
  );
};
