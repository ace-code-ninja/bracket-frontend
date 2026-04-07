import { CompetitionSlotsEnum } from '@/enums/competitionSlots.enum.ts';
import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum.ts';

import { isExist } from '@/utils/common.util.ts';

import {
  ConferenceType,
  MatchSelectionType,
  MatchType,
} from '@/@types/api.types.ts';
import {
  OptionStatusType,
  StoreConferenceType,
} from '@/@types/custom.types.ts';

export const BRACKET_PT = 'pt-[80px]';

// Margin top values by size
export const matchItemMt: Record<number, string> = {
  16: '0',
  8: '0',
  4: '44px',
  2: '131px',
  1: '304px',
  0: '0',
};
// Even element margin top by size
export const matchItemEvery2nMt: Record<number, string> = {
  16: '0',
  8: '0',
  4: '0',
  2: '0',
  1: '0',
  0: '0',
};
// Even element margin bottom by size
export const matchItemEvery2nMb: Record<number, string> = {
  16: '0',
  8: '0',
  4: '42px',
  2: '40px',
  1: '40px',
  0: '0',
};
// Margin bottom values by size
export const matchItemMb: Record<number, string> = {
  16: '0',
  8: '0',
  4: '86px',
  2: '258px',
  1: '84px',
  0: '0',
};
// Height values by size
export const connectorHeight: Record<number, string> = {
  16: '88px',
  8: '88px',
  4: '174px',
  2: '346px',
  1: '90px',
  0: '0',
};
// Margin top values by size
export const connectorMt: Record<number, string> = {
  16: '48px',
  8: '48px',
  4: '0',
  2: '0',
  1: '0',
  0: '0',
};
// Margin bottom values by size
export const connectorMb: Record<number, string> = {
  16: '0',
  8: '0',
  4: '170px',
  2: '148px',
  1: '0',
  0: '0',
};
// Even element margin top by size
export const connectorEvery2nMt: Record<number, string> = {
  16: '84px',
  8: '84px',
  4: '0',
  2: '0',
  1: '0',
  0: '0',
};
// Even element margin bottom by size
export const connectorEvery2nMb: Record<number, string> = {
  16: '50px',
  8: '50px',
  4: '0',
  2: '0',
  1: '0',
  0: '0',
};
// Odd element margin top by size
export const connectorEvery1nMt: Record<number, string> = {
  16: '34px',
  8: '34px',
  4: '78px',
  2: '165px',
  1: '293px',
  0: '0',
};
// Offset top for round title by size
export const roundTitleOffsetTop: Record<number, string> = {
  16: '0',
  8: '0',
  4: '10px',
  2: '85px',
  1: '240px',
  0: '0',
};
// Offset top for round subtitle by size
export const roundSubTitleOffsetTop: Record<number, string> = {
  16: '20px',
  8: '54px',
  4: '100px',
  2: '185px',
  1: '355px',
  0: '0',
};

export const connectorBorderRadiusByAlign: Record<ConferenceAlignEnum, string> =
  {
    left: '0 8px 8px 0',
    right: '8px 0 0 8px',
    center: '0 8px 8px 0',
  };

export const connectorFloatByAlign: Record<ConferenceAlignEnum, string> = {
  left: 'left',
  right: 'right',
  center: 'left',
};

export const renderConnectorBorderStylesByAlign = (
  size: number,
  align: ConferenceAlignEnum
) => {
  if (size <= 1) return { border: '0' };
  else {
    switch (align) {
      case ConferenceAlignEnum.right:
        return {
          borderTop: '2px solid',
          borderRight: '0',
          borderBottom: '2px solid',
          borderLeft: '2px solid',
          borderColor: 'var(--connector-color)', // connector
        };
      case ConferenceAlignEnum.center:
      case ConferenceAlignEnum.left:
      default:
        return {
          borderTop: '2px solid',
          borderRight: '2px solid',
          borderBottom: '2px solid',
          borderLeft: '0',
          borderColor: 'var(--connector-color)', // connector
        };
    }
  }
};

export const renderConnectorBorderPseudoAfterStylesByAlignChakra = (
  size: number,
  align: ConferenceAlignEnum
) => {
  if (size <= 1) return { left: '0' };
  else {
    switch (align) {
      case ConferenceAlignEnum.center:
        return {
          left: '12px',
        };
      case ConferenceAlignEnum.right:
        return {
          right: '12px',
        };
      case ConferenceAlignEnum.left:
      default:
        return {
          left: '12px',
        };
    }
  }
};

export const isAwayTeamInSelections = (
  teamId: string | undefined | null,
  match: MatchType | undefined
) => teamId === match?.awayTeamId;
export const isHomeTeamInSelections = (
  teamId: string | undefined | null,
  match: MatchType | undefined
) => teamId === match?.homeTeamId;

export const isTeamEliminatedInPreviousRound = ({
  teamId,
  matches,
  currentMatch,
}: {
  teamId: string | null;
  matches: MatchType[];
  currentMatch: MatchType;
}): boolean => {
  if (!teamId || !currentMatch.roundId) return false;

  // Get all matches from earlier rounds (lower roundId)
  const previousRoundMatches = matches.filter(
    (match) =>
      match.roundId !== null &&
      currentMatch.roundId !== null &&
      match.roundId < currentMatch.roundId
  );

  // Check if team appears in any previous match and lost
  for (const match of previousRoundMatches) {
    const teamIsInMatch =
      match.homeTeamId === teamId || match.awayTeamId === teamId;

    if (teamIsInMatch && match.winnerTeamId) {
      // Team played in this match and there's a winner
      if (match.winnerTeamId !== teamId) {
        // Team lost
        return true;
      }
    }
  }

  return false;
};

export const getOptionStatusByTeamId = ({
  teamId,
  isEnabled,
  match,
  foundSelection,
  foundMatchInInitialMatches,
}: {
  teamId: string | null;
  isEnabled: boolean;
  match: MatchType | undefined;
  foundSelection: Partial<MatchSelectionType> | undefined;
  foundMatchInInitialMatches: MatchType | undefined;
}): OptionStatusType => {
  const isAwayTeam = isAwayTeamInSelections(teamId, match);
  const isHomeTeam = isHomeTeamInSelections(teamId, match);
  const isAwayTeamWon = match?.winnerTeamId === match?.awayTeamId;
  const isHomeTeamWon = match?.winnerTeamId === match?.homeTeamId;
  const isAwayTeamEqualsToAwayInInitMatch =
    teamId === foundMatchInInitialMatches?.awayTeamId;
  const isHomeTeamEqualsToHomeInInitMatch =
    teamId === foundMatchInInitialMatches?.homeTeamId;

  if (isEnabled || match?.winnerTeamId === null) {
    return foundSelection ? 'selection' : 'none';
  }
  if (foundSelection) {
    // TODO
    // if (match?.status === MatchTypeEnum.LIVE) {
    //   return 'locked';
    // }
    if (foundMatchInInitialMatches) {
      // Check for eliminated: team advanced into this slot from an unexpected path
      if (isAwayTeam) {
        if (!isAwayTeamEqualsToAwayInInitMatch) return 'eliminated';
        else if (isAwayTeamWon) return 'correct';
        else return 'incorrect';
      } else if (isHomeTeam) {
        if (!isHomeTeamEqualsToHomeInInitMatch) return 'eliminated';
        if (isHomeTeamWon) return 'correct';
        else return 'incorrect';
      }
      return 'locked';
    }
    // foundMatchInInitialMatches unavailable — resolve directly from match result
    if (isAwayTeam) return isAwayTeamWon ? 'correct' : 'incorrect';
    if (isHomeTeam) return isHomeTeamWon ? 'correct' : 'incorrect';
    return 'locked';
  }
  if (match?.winnerTeamId) {
    // No user selection — highlight actual winner without implying a user pick
    if (teamId === match.winnerTeamId) return 'winner';
  }
  return 'none';
};

export const createRoundsGridByConferences = ({
  matches,
  conferences,
}: {
  matches: MatchType[];
  conferences: ConferenceType[];
}): StoreConferenceType[] => {
  return conferences?.map((x) => {
    // eslint-disable-next-line
    const rounds: StoreConferenceType['rounds'] | any = {
      [CompetitionSlotsEnum.A]: [],
      [CompetitionSlotsEnum.B]: [],
      [CompetitionSlotsEnum.C]: [],
      [CompetitionSlotsEnum.D]: [],
      [CompetitionSlotsEnum.E]: [],
      [CompetitionSlotsEnum.F]: [],
      [CompetitionSlotsEnum.G]: [],
      [CompetitionSlotsEnum.H]: [],
      [CompetitionSlotsEnum.I]: [],
      [CompetitionSlotsEnum.J]: [],
    };
    const conferenceMatches = matches?.filter(
      (y) => y.conferenceId === x.conferenceId
    );

    conferenceMatches?.map((y) => {
      const competitionSlot = y.slot?.[0] as keyof typeof CompetitionSlotsEnum;
      if (competitionSlot) {
        rounds[competitionSlot] = [...rounds[competitionSlot], y];
      }
      return;
    });
    return { ...x, rounds };
  });
};

export const totalSelectedMatches = (
  matches: MatchType[],
  selections: Partial<MatchSelectionType>[]
) => {
  return selections.reduce((acc, x) => {
    return matches.find((y) => y.matchId === x.matchId) ? (acc += 1) : acc;
  }, 0);
};

// Uses for BracketScore
export const totalCorrectSelections = (
  matches: MatchType[],
  selections: Partial<MatchSelectionType>[]
): number => {
  return selections.reduce((acc, selection) => {
    return matches.find(
      (match) =>
        match.matchId === selection.matchId &&
        match.winnerTeamId === selection.winnerTeamId
    )
      ? (acc += 1)
      : acc;
  }, 0);
};

export const calcBracketProgress = (
  matches: MatchType[],
  selections: Partial<MatchSelectionType>[],
  tiebreakerValue: number
) => {
  const totalMatches = matches?.length + 1; // +1 it's tiebreaker value
  const totalMatchesInSelections = totalSelectedMatches(matches, selections);
  const totalSelectedWithTiebreaker = tiebreakerValue
    ? totalMatchesInSelections + 1
    : totalMatchesInSelections;
  const percent = ((totalSelectedWithTiebreaker / totalMatches) * 100).toFixed(
    0
  );
  // Ensure the value is within the range [0, 100]
  return Math.min(100, Math.max(0, Number(percent)));
};

export const filterMatchesByConferenceId = (
  conferenceId: number,
  matches: MatchType[]
) => matches?.filter((x) => x.conferenceId === conferenceId);

export const isConferenceCompleted = ({
  conferenceId,
  selections,
  matches,
}: {
  conferenceId: number;
  selections: Partial<MatchSelectionType>[];
  matches: MatchType[];
}) => {
  const conferenceMatches = filterMatchesByConferenceId(conferenceId, matches);
  // TODO: simplify to selection.conferenceId === match.conferenceId when BE will be ready
  const conferenceSelections = selections?.filter((x) =>
    conferenceMatches?.find((y) => y.matchId === x.matchId)
  );

  return !!(
    conferenceMatches?.length &&
    conferenceSelections?.length &&
    conferenceMatches?.length === conferenceSelections?.length
  );
};

export const nextUncompletedConference = ({
  conferences,
  matches,
  selections,
}: {
  conferences: StoreConferenceType[];
  matches: MatchType[];
  selections: Partial<MatchSelectionType>[];
}) =>
  conferences?.find(
    (x) =>
      !isConferenceCompleted({
        conferenceId: x.conferenceId as number,
        matches,
        selections,
      })
  );

export const isBracketCompleted = ({
  conferences,
  matches,
  selections,
}: {
  conferences: StoreConferenceType[];
  matches: MatchType[];
  selections: Partial<MatchSelectionType>[];
}) =>
  conferences?.every((x) =>
    isConferenceCompleted({
      conferenceId: x.conferenceId as number,
      matches,
      selections,
    })
  );

export const isAllConferencesExceptFinalCompleted = ({
  conferences,
  matches,
  selections,
}: {
  conferences: StoreConferenceType[];
  matches: MatchType[];
  selections: Partial<MatchSelectionType>[];
}) =>
  conferences
    ?.filter((x) => !x.rounds['A'].length)
    .every((x) =>
      isConferenceCompleted({
        conferenceId: x.conferenceId as number,
        matches,
        selections,
      })
    );

export const SlotsArr = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);

export const getUserWrongPickForSlot = ({
  slot,
  conferenceId,
  variant,
  initialMatches,
  initialSelections,
  currentTeamId,
}: {
  slot: string | undefined;
  conferenceId: number | null;
  variant: 'home' | 'away';
  initialMatches: MatchType[];
  initialSelections: MatchSelectionType[];
  currentTeamId: string | null;
}): { teamName: string | null; teamRank: string | number | null } | null => {
  if (!slot || !currentTeamId) return null;

  const [roundLetter, posStr] = slot.split(':');
  const currentPos = parseInt(posStr);
  if (!roundLetter || isNaN(currentPos)) return null;

  const roundIdx = SlotsArr.indexOf(roundLetter);
  if (roundIdx === -1) return null;

  const prevRoundLetter = SlotsArr[roundIdx + 1];
  if (!prevRoundLetter) return null;

  // even position → winner becomes HOME; odd → AWAY
  const prevPos = variant === 'home' ? currentPos * 2 : currentPos * 2 - 1;
  const prevSlot = `${prevRoundLetter}:${prevPos}`;

  const prevMatch = initialMatches.find(
    (m) => m.slot === prevSlot && m.conferenceId === conferenceId
  );
  if (!prevMatch) return null;

  const prevSelection = initialSelections.find(
    (s) => s.matchId === prevMatch.matchId
  );
  if (!prevSelection?.winnerTeamId) return null;

  if (prevSelection.winnerTeamId === currentTeamId) return null;

  const isHome = prevSelection.winnerTeamId === prevMatch.homeTeamId;
  const isAway = prevSelection.winnerTeamId === prevMatch.awayTeamId;

  if (isHome)
    return {
      teamName: prevMatch.homeTeamName,
      teamRank: prevMatch.homeTeamRank,
    };
  if (isAway)
    return {
      teamName: prevMatch.awayTeamName,
      teamRank: prevMatch.awayTeamRank,
    };

  return null;
};

export const setTeamInNeededSlotNextMatch = ({
  foundMatch,
  winnerTeamId,
  posOfCurrSlot,
}: {
  foundMatch: MatchType | undefined;
  winnerTeamId: string | null;
  posOfCurrSlot: number;
}) => {
  const isHomeTeamClicked = winnerTeamId === foundMatch?.homeTeamId;
  if (foundMatch) {
    if (posOfCurrSlot % 2 === 0) {
      // Remove match-related and away-team-related props
      const {
        matchId, // eslint-disable-line
        conferenceId, // eslint-disable-line
        slot, // eslint-disable-line
        awayTeamId, // eslint-disable-line
        awayTeamRank, // eslint-disable-line
        awayTeamName, // eslint-disable-line
        awayTeamLogo, // eslint-disable-line
        awayTeamStats, // eslint-disable-line
        roundName, // eslint-disable-line
        ...rest
      } = foundMatch || {};
      return {
        ...rest,
        homeTeamId: isHomeTeamClicked
          ? foundMatch?.homeTeamId
          : foundMatch?.awayTeamId,
        homeTeamRank: isHomeTeamClicked
          ? foundMatch?.homeTeamRank
          : foundMatch?.awayTeamRank,
        homeTeamName: isHomeTeamClicked
          ? foundMatch?.homeTeamName
          : foundMatch?.awayTeamName,
        homeTeamLogo: isHomeTeamClicked
          ? foundMatch?.homeTeamLogo
          : foundMatch?.awayTeamLogo,
        homeTeamStats: isHomeTeamClicked
          ? foundMatch?.homeTeamStats
          : foundMatch?.awayTeamStats,
      };
    } else {
      // Remove match-related and home-team-related props
      const {
        matchId, // eslint-disable-line
        conferenceId, // eslint-disable-line
        slot, // eslint-disable-line
        homeTeamId, // eslint-disable-line
        homeTeamRank, // eslint-disable-line
        homeTeamName, // eslint-disable-line
        homeTeamLogo, // eslint-disable-line
        homeTeamStats, // eslint-disable-line
        roundName, // eslint-disable-line
        ...rest
      } = foundMatch || {};
      return {
        ...rest,
        awayTeamId: isHomeTeamClicked
          ? foundMatch?.homeTeamId
          : foundMatch?.awayTeamId,
        awayTeamRank: isHomeTeamClicked
          ? foundMatch?.homeTeamRank
          : foundMatch?.awayTeamRank,
        awayTeamName: isHomeTeamClicked
          ? foundMatch?.homeTeamName
          : foundMatch?.awayTeamName,
        awayTeamLogo: isHomeTeamClicked
          ? foundMatch?.homeTeamLogo
          : foundMatch?.awayTeamLogo,
        awayTeamStats: isHomeTeamClicked
          ? foundMatch?.homeTeamStats
          : foundMatch?.awayTeamStats,
      };
    }
  }
  return {};
};

export const transformRoundsGridIntoArray = (
  rounds: StoreConferenceType['rounds']
) => Object.values(rounds).flat();

export const moveArrItemToCenterOfArr = (
  arr: MatchType[],
  item: MatchType | undefined
) => {
  if (!item) return arr;
  const index = arr.findIndex((x) => x.conferenceId === item.conferenceId);

  if (index === -1) return arr;
  arr.splice(index, 1);
  const centerIndex = Math.floor(arr.length / 2);
  arr.splice(centerIndex, 0, item);

  return arr;
};

export const isFinalConfMatchAndNoSelection = (
  optionStatus: OptionStatusType,
  align: ConferenceAlignEnum
) => optionStatus === 'none' && align === ConferenceAlignEnum.center;

export const isPrevRoundAllSelected = ({
  conferences,
  lastFilledSlot,
  selections,
  selectedConferenceId,
}: {
  conferences: StoreConferenceType[];
  lastFilledSlot?: {
    conferenceId: number;
    slot: string;
  };
  selectedConferenceId: number | null;
  selections: Partial<MatchSelectionType>[];
}) => {
  const foundConference = conferences?.find(
    (x) => x.conferenceId === selectedConferenceId
  );
  const foundPrevRoundSlot = lastFilledSlot?.slot
    ? Object.keys(foundConference?.rounds || [])?.find(
        (x) => x > lastFilledSlot?.slot?.[0]
      )
    : undefined;

  if (!foundConference || !foundPrevRoundSlot) return false;

  const neededRound =
    foundConference.rounds[foundPrevRoundSlot as CompetitionSlotsEnum];

  const roundMatchesInSelections = selections?.filter((x) =>
    neededRound.find((y) => y.matchId === x.matchId)
  );

  return neededRound.length === roundMatchesInSelections.length;
};

export const isTiebreakerButtonDisabled = (
  tiebreakerVal: string,
  isAllBracketCompleted: boolean
) => !tiebreakerVal || !isAllBracketCompleted;

export const resetNeededMatchInMatchesByMatchId = (
  matches: MatchType[],
  newMatch: MatchType
) =>
  matches.map((match) =>
    match.matchId === newMatch?.matchId ? newMatch : match
  );

export const setNewBodyForAwayTeamMatch = ({
  currentRoundMatch,
  isAwayTeam,
  prevRoundMatch,
}: {
  currentRoundMatch: MatchType;
  isAwayTeam: boolean;
  prevRoundMatch: MatchType;
}) => ({
  ...currentRoundMatch,
  awayTeamName: isAwayTeam
    ? prevRoundMatch.awayTeamName
    : prevRoundMatch.homeTeamName,
  awayTeamId: isAwayTeam
    ? prevRoundMatch.awayTeamId
    : prevRoundMatch.homeTeamId,
  awayTeamRank: isAwayTeam
    ? prevRoundMatch.awayTeamRank
    : prevRoundMatch.homeTeamRank,
  awayTeamLogo: isAwayTeam
    ? prevRoundMatch.awayTeamLogo
    : prevRoundMatch.homeTeamLogo,
  awayTeamStats: isAwayTeam
    ? prevRoundMatch.awayTeamStats
    : prevRoundMatch.homeTeamStats,
});

export const setNewBodyForHomeTeamMatch = ({
  currentRoundMatch,
  isAwayTeam,
  prevRoundMatch,
}: {
  currentRoundMatch: MatchType;
  isAwayTeam: boolean;
  prevRoundMatch: MatchType;
}) => ({
  ...currentRoundMatch,
  homeTeamName: isAwayTeam
    ? prevRoundMatch.awayTeamName
    : prevRoundMatch.homeTeamName,
  homeTeamId: isAwayTeam
    ? prevRoundMatch.awayTeamId
    : prevRoundMatch.homeTeamId,
  homeTeamRank: isAwayTeam
    ? prevRoundMatch.awayTeamRank
    : prevRoundMatch.homeTeamRank,
  homeTeamLogo: isAwayTeam
    ? prevRoundMatch.awayTeamLogo
    : prevRoundMatch.homeTeamLogo,
  homeTeamStats: isAwayTeam
    ? prevRoundMatch.awayTeamStats
    : prevRoundMatch.homeTeamStats,
});

export const nullifyHomeTeamMatch = (match: MatchType) => ({
  ...match,
  homeTeamName: null,
  homeTeamId: null,
  homeTeamRank: null,
  homeTeamLogo: null,
  homeTeamStats: [],
});

export const nullifyAwayTeamMatch = (match: MatchType) => ({
  ...match,
  awayTeamName: null,
  awayTeamId: null,
  awayTeamRank: null,
  awayTeamLogo: null,
  awayTeamStats: [],
});

export const isSelectionsHaveNotBeenChanged = (
  selections: Partial<MatchSelectionType>[],
  initialSelections: MatchSelectionType[]
) => {
  const notChangedSelections = selections.filter((s) =>
    initialSelections.some(
      (is) => is.matchId === s.matchId && is.winnerTeamId === s.winnerTeamId
    )
  );
  return notChangedSelections.length === initialSelections.length;
};

export const foundFinalConference = (conferences: StoreConferenceType[]) =>
  conferences.find((x) => x.rounds[CompetitionSlotsEnum.A].length);
