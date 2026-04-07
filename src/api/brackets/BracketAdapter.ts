import { BracketTournamentTypeEnum } from '@/enums/bracketTournamentType.enum';
import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import {
  BracketSettingType,
  ConferenceType,
  GetMatchesRes,
  MatchType,
  UserSelectionType,
} from '@/@types/api.types';

import {
  CreateSelectionsReqBodyV1,
  CreateSelectionsReqBodyV2,
  UserSelectionTypeV2,
} from '../user-selections/types';
import {
  BracketWithDetails,
  GetBracketResponse,
  Region,
  Round,
  V2MatchType,
} from './types';

export class BracketAdapter {
  private static readonly MARCH_MADNESS_ROUND_NAMES: Record<number, string> = {
    1: 'Round of 64',
    2: 'Round of 32',
    3: 'Sweet 16',
    4: 'Elite 8',
    5: 'Final Four',
    6: 'Championship',
  };

  private static readonly REGION_POSITION_TO_ALIGN: Record<
    string,
    ConferenceAlignEnum
  > = {
    East: ConferenceAlignEnum.left,
    West: ConferenceAlignEnum.right,
    South: ConferenceAlignEnum.left,
    Midwest: ConferenceAlignEnum.right,
    'Final Four': ConferenceAlignEnum.center,
  };

  private static readonly NHL_PLAYOFF_ROUND_NAMES: Record<number, string> = {
    3: 'First Round',
    4: 'Conference Semi-Finals',
    5: 'Conference Finals',
    6: 'Championship',
  };

  static resolveRoundName(
    round: Round | undefined,
    tournamentType: string
  ): string {
    const value = round?.value;
    if (value === undefined) return round?.name || '';

    if (tournamentType === BracketTournamentTypeEnum.NHLPlayOff) {
      return BracketAdapter.NHL_PLAYOFF_ROUND_NAMES[value] ?? round?.name ?? '';
    }

    return BracketAdapter.MARCH_MADNESS_ROUND_NAMES[value] ?? round?.name ?? '';
  }

  static adapt(bracket: GetBracketResponse): GetMatchesRes {
    return {
      matches: this.transformMatches(bracket.matchups, bracket.bracket),
      conferences: this.transformToConferences(
        bracket.regions,
        bracket.matchups
      ),
      bracketSetting: this.transformToBracketSettings(bracket.bracket),
    };
  }

  static transformMatches(
    matches: V2MatchType[],
    bracket: BracketWithDetails
  ): MatchType[] {
    return matches.map((match): MatchType => {
      const roundPointsEntry = bracket.roundPoints?.find(
        (rp) => rp.roundId === Number(match.round?.id)
      );
      const possiblePoints = String(
        roundPointsEntry?.points ?? bracket.template.points
      );

      return {
        matchId: match.id,
        awayTeamId: match.awayTeamId,
        awayTeamLogo: null,
        awayTeamName: match.awayTeam?.name || '',
        awayTeamPossiblePoints: possiblePoints,
        awayTeamRank: match.awayTeam?.seed || null,
        awayTeamStats: [],
        awayTeamWinPercentage: null,
        conferenceId: Number(match.region?.id) || 0,
        conferenceName: match.region?.name || '',
        homeTeamId: match.homeTeamId,
        homeTeamLogo: null,
        homeTeamName: match.homeTeam?.name || '',
        homeTeamPossiblePoints: possiblePoints,
        homeTeamRank: match.homeTeam?.seed || null,
        homeTeamStats: [],
        homeTeamWinPercentage: null,
        awayTeamInfo: null,
        homeTeamInfo: null,
        result:
          match.awayTeamScore && match.homeTeamScore
            ? {
                awayScore: String(match.awayTeamScore),
                homeScore: String(match.homeTeamScore),
              }
            : null,
        roundId: Number(match.round?.id),
        roundName: BracketAdapter.resolveRoundName(
          match.round,
          bracket.tournament.tournamentType
        ),
        slot: match.slot || '',
        winnerTeamId: match.winnerId || null,
      };
    });
  }

  static transformToBracketSettings(
    bracket: BracketWithDetails
  ): BracketSettingType {
    return {
      bracketId: bracket.id,
      closeSelectionsUtc: bracket.closesAt,
      competition: bracket.tournament.id,
      openSelectionsUtc: bracket.opensAt,
      tiebreakerAnswer: bracket.template.tiebreakerAnswer,
      tiebreakerQuestion:
        bracket.template.tiebreakerQuestion ||
        'Predict the total points scored in the championship',
      tournamentName: bracket.tournament.name,
      tournamentType: bracket.tournament.tournamentType,
      theme: bracket.theme,
    };
  }

  static transformToConferences(
    regions: Region[],
    matchups: V2MatchType[]
  ): ConferenceType[] {
    const regionIdsInMatchups = new Set(
      matchups
        .map((matchup) => matchup.region?.id)
        .filter((id): id is string => id !== null && id !== undefined)
    );

    const positionOrder = ['East', 'West', 'South', 'Midwest', 'Final Four'];

    return regions
      .filter((region) => regionIdsInMatchups.has(region.id))
      .sort((a, b) => {
        const aIndex = positionOrder.indexOf(a.position);
        const bIndex = positionOrder.indexOf(b.position);
        return aIndex - bIndex;
      })
      .map((region) => ({
        conferenceId: parseInt(region.id),
        align:
          BracketAdapter.REGION_POSITION_TO_ALIGN[region.position] ??
          ConferenceAlignEnum.left,
        name: region.name,
      }));
  }

  static transformToCreateSelectionsReqBodyV2(
    selections: CreateSelectionsReqBodyV1
  ): CreateSelectionsReqBodyV2 {
    return {
      tiebreakerAnswer: selections.answer,
      selectionMatchups: selections.selectionMatches.map((selection) => ({
        matchupId: selection.selectionMatchId,
        winnerTeamId: selection.winnerTeamId,
      })),
    };
  }

  static transformToUserSelectionType(selections: {
    userSelection: UserSelectionTypeV2;
  }): UserSelectionType {
    return {
      userSelectionId: selections.userSelection.userSelectionId,
      userId: selections.userSelection.userId,
      competition: selections.userSelection.bracketId,
      answer: selections.userSelection.tiebreakerAnswer,
      points: selections.userSelection.points,
      selectionMatches: selections.userSelection.selectionMatchups.map(
        (selection) => ({
          selectionMatchId: selection.selectionMatchupId,
          userSelectionId: selection.userSelectionId,
          matchId: selection.matchupId,
          winnerTeamId: selection.winnerTeamId,
          isCorrect: selection.isCorrect,
        })
      ),
      pointStats: selections.userSelection.pointStats,
    };
  }
}
