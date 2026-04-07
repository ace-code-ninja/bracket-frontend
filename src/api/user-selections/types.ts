import { MatchType } from '@/@types/api.types';

export type CreateSelectionsReqBodyV1 = {
  answer: number;
  selectionMatches: {
    selectionMatchId: MatchType['matchId'];
    winnerTeamId: MatchType['winnerTeamId'];
  }[];
};

export type CreateSelectionsReqBodyV2 = {
  tiebreakerAnswer: number;
  selectionMatchups: {
    matchupId: MatchType['matchId'];
    winnerTeamId: MatchType['winnerTeamId'];
  }[];
};

export type UpdateSelectionsReqBodyV1 = CreateSelectionsReqBodyV1 & {
  id: number | string;
};

export type UpdateSelectionsReqBodyV2 = CreateSelectionsReqBodyV2 & {
  id: number | string;
};

type SelectionMatchupType = {
  selectionMatchupId: string;
  userSelectionId: string;
  matchupId: string;
  winnerTeamId: string;
  isCorrect: null;
};

export type PointsByRound = {
  points: number;
  regionId: number;
  roundId: number;
};

export type UserSelectionTypeV2 = {
  userSelectionId: string;
  userId: string;
  bracketId: string;
  tiebreakerAnswer: string;
  points: number;
  pointStats: PointsByRound[];
  selectionMatchups: SelectionMatchupType[];
};

export type GetSelectionsResV2 = {
  userSelection: UserSelectionTypeV2;
};
