import { TournamentTypeEnum } from '@/enums/tournamentType.enum';

import { BracketTournamentTypeEnum } from '../../enums/bracketTournamentType.enum';

type BracketStatus = 'draft' | 'active';

export const THEME_MODES = ['light', 'dark'] as const;
type ThemeMode = (typeof THEME_MODES)[number];

export type ThemeType = {
  id: string | null;
  themeMode: ThemeMode;
  primaryColor: string;
  logoUrl: string | null;
  backgroundUrl: string | null;
};

export type RoundPoint = {
  points: number;
  roundId: number;
  tournamentId: string;
};

export type Bracket = {
  id: string;
  tournament: Tournament;
  theme: ThemeType;
  name: string;
  description: string;
  opensAt: string;
  roundPoints: RoundPoint[];
  closesAt: string;
  tournamentStart: string;
  tournamentEnd: string;
  tournamentType: BracketTournamentTypeEnum;
  status: BracketStatus;
  createdAt: string;
  updatedAt: string;
};

type Template = {
  id: string;
  name: string;
  description: string;
  twoSided: boolean;
  bracketSize: number;
  points: number;
  tiebreakerQuestion: string;
  tiebreakerAnswer: string | null;
};

export interface BracketWithDetails extends Bracket {
  customer: {
    id: string;
    name: string;
    slug: string;
  } | null;
  template: Template;
}

export type V2MatchType = {
  id: string;
  tournamentId: string;
  round: Round;
  position: number;
  region: Region | null;
  homeTeamId: string | null;
  awayTeamId: string | null;
  winnerId: string | null;
  homeTeamScore: number | null;
  awayTeamScore: number | null;
  isComplete: boolean;
  homeTeam: Team | null;
  awayTeam: Team | null;

  roundName?: string | null;
  slot?: string;
};

export type Region = {
  id: string;
  name: string;
  position: string;
};

export type Round = {
  id: number | string;
  name: string;
  value?: number;
};

export interface GetBracketResponse {
  bracket: BracketWithDetails;
  matchups: V2MatchType[];
  participantCount: number;
  regions: Region[];
  rounds: Round[];
}

type Tournament = {
  id: string;
  name: string;
  description: string;
  bracketSize: number;
  teams: string[];
  brackets: string[];
  tournamentStart: string;
  tournamentEnd: string;
  tournamentType: TournamentTypeEnum;
  createdAt: string;
  updatedAt: string;

  // ? is it tournament related or bracket related
  twoSided: boolean;
  // ? is it tournament related or bracket related
  // ? what type: string[] | Record<string, { id: string, name: string }>[]
  rounds: string[];
};

type Team = {
  id: string;
  name: string;
  seed: number;
  region?: Region;
};
