import { describe, expect, it } from 'vitest';

import { CompetitionSlotsEnum } from '@/enums/competitionSlots.enum';
import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import {
  calcBracketProgress,
  connectorBorderRadiusByAlign,
  connectorFloatByAlign,
  createRoundsGridByConferences,
  filterMatchesByConferenceId,
  getOptionStatusByTeamId,
  isAllConferencesExceptFinalCompleted,
  isAwayTeamInSelections,
  isBracketCompleted,
  isConferenceCompleted,
  isFinalConfMatchAndNoSelection,
  isHomeTeamInSelections,
  isPrevRoundAllSelected,
  isSelectionsHaveNotBeenChanged,
  isTeamEliminatedInPreviousRound,
  isTiebreakerButtonDisabled,
  moveArrItemToCenterOfArr,
  nullifyAwayTeamMatch,
  nullifyHomeTeamMatch,
  renderConnectorBorderPseudoAfterStylesByAlignChakra,
  renderConnectorBorderStylesByAlign,
  resetNeededMatchInMatchesByMatchId,
  setNewBodyForAwayTeamMatch,
  setNewBodyForHomeTeamMatch,
  setTeamInNeededSlotNextMatch,
  totalCorrectSelections,
  totalSelectedMatches,
  transformRoundsGridIntoArray,
} from '@/utils/bracket.util';

import {
  ConferenceType,
  MatchSelectionType,
  MatchType,
} from '@/@types/api.types';
import { StoreConferenceType } from '@/@types/custom.types';

describe('bracket.util', () => {
  const mockMatch: MatchType = {
    matchId: 'match1',
    homeTeamId: 'team1',
    awayTeamId: 'team2',
    homeTeamName: 'Team 1',
    awayTeamName: 'Team 2',
    homeTeamRank: 1,
    awayTeamRank: 2,
    homeTeamLogo: null,
    awayTeamLogo: null,
    homeTeamPossiblePoints: '10',
    awayTeamPossiblePoints: '10',
    homeTeamStats: [],
    awayTeamStats: [],
    homeTeamWinPercentage: null,
    awayTeamWinPercentage: null,
    result: null,
    roundId: 1,
    roundName: 'Round 1',
    slot: 'A1',
    winnerTeamId: null,
    conferenceId: 1,
    conferenceName: 'Conference 1',
  };

  describe('isAwayTeamInSelections', () => {
    it('should return true when teamId matches awayTeamId', () => {
      expect(isAwayTeamInSelections('team2', mockMatch)).toBe(true);
    });

    it('should return false when teamId does not match awayTeamId', () => {
      expect(isAwayTeamInSelections('team1', mockMatch)).toBe(false);
    });

    it('should return false when teamId is null', () => {
      expect(isAwayTeamInSelections(null, mockMatch)).toBe(false);
    });

    it('should return false when match is undefined', () => {
      expect(isAwayTeamInSelections('team2', undefined)).toBe(false);
    });
  });

  describe('isHomeTeamInSelections', () => {
    it('should return true when teamId matches homeTeamId', () => {
      expect(isHomeTeamInSelections('team1', mockMatch)).toBe(true);
    });

    it('should return false when teamId does not match homeTeamId', () => {
      expect(isHomeTeamInSelections('team2', mockMatch)).toBe(false);
    });

    it('should return false when teamId is null', () => {
      expect(isHomeTeamInSelections(null, mockMatch)).toBe(false);
    });

    it('should return false when match is undefined', () => {
      expect(isHomeTeamInSelections('team1', undefined)).toBe(false);
    });
  });

  describe('getOptionStatusByTeamId', () => {
    it('should return "selection" when bracket is enabled and team is selected', () => {
      const result = getOptionStatusByTeamId({
        teamId: 'team1',
        isEnabled: true,
        match: mockMatch,
        foundSelection: { matchId: 'match1', winnerTeamId: 'team1' },
        foundMatchInInitialMatches: undefined,
      });

      expect(result).toBe('selection');
    });

    it('should return "none" when bracket is enabled and team is not selected', () => {
      const result = getOptionStatusByTeamId({
        teamId: 'team1',
        isEnabled: true,
        match: mockMatch,
        foundSelection: undefined,
        foundMatchInInitialMatches: undefined,
      });

      expect(result).toBe('none');
    });

    it('should return "correct" when home team won and was selected', () => {
      const matchWithWinner = { ...mockMatch, winnerTeamId: 'team1' };
      const result = getOptionStatusByTeamId({
        teamId: 'team1',
        isEnabled: false,
        match: matchWithWinner,
        foundSelection: { matchId: 'match1', winnerTeamId: 'team1' },
        foundMatchInInitialMatches: mockMatch,
      });

      expect(result).toBe('correct');
    });

    it('should return "incorrect" when home team lost but was selected', () => {
      const matchWithWinner = { ...mockMatch, winnerTeamId: 'team2' };
      const result = getOptionStatusByTeamId({
        teamId: 'team1',
        isEnabled: false,
        match: matchWithWinner,
        foundSelection: { matchId: 'match1', winnerTeamId: 'team1' },
        foundMatchInInitialMatches: mockMatch,
      });

      expect(result).toBe('incorrect');
    });

    it('should return "eliminated" when away team changed from initial match', () => {
      const matchWithWinner = {
        ...mockMatch,
        awayTeamId: 'team3',
        winnerTeamId: 'team3',
      };
      const result = getOptionStatusByTeamId({
        teamId: 'team3',
        isEnabled: false,
        match: matchWithWinner,
        foundSelection: { matchId: 'match1', winnerTeamId: 'team3' },
        foundMatchInInitialMatches: mockMatch,
      });

      expect(result).toBe('eliminated');
    });
  });

  describe('totalSelectedMatches', () => {
    it('should count matches that are in selections', () => {
      const matches = [mockMatch, { ...mockMatch, matchId: 'match2' }];
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      expect(totalSelectedMatches(matches, selections)).toBe(2);
    });

    it('should return 0 when no selections match', () => {
      const matches = [mockMatch];
      const selections = [{ matchId: 'match999', winnerTeamId: 'team1' }];

      expect(totalSelectedMatches(matches, selections)).toBe(0);
    });

    it('should handle empty selections', () => {
      const matches = [mockMatch];
      expect(totalSelectedMatches(matches, [])).toBe(0);
    });
  });

  describe('totalCorrectSelections', () => {
    it('should count correct selections', () => {
      const matches = [
        { ...mockMatch, matchId: 'match1', winnerTeamId: 'team1' },
        { ...mockMatch, matchId: 'match2', winnerTeamId: 'team2' },
      ];
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      expect(totalCorrectSelections(matches, selections)).toBe(2);
    });

    it('should not count incorrect selections', () => {
      const matches = [{ ...mockMatch, winnerTeamId: 'team1' }];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team2' }];

      expect(totalCorrectSelections(matches, selections)).toBe(0);
    });

    it('should handle empty selections', () => {
      const matches = [mockMatch];
      expect(totalCorrectSelections(matches, [])).toBe(0);
    });
  });

  describe('calcBracketProgress', () => {
    it('should calculate progress with tiebreaker', () => {
      const matches = [mockMatch, { ...mockMatch, matchId: 'match2' }];
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      const progress = calcBracketProgress(matches, selections, 100);
      expect(progress).toBe(100);
    });

    it('should calculate progress without tiebreaker', () => {
      const matches = [mockMatch, { ...mockMatch, matchId: 'match2' }];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const progress = calcBracketProgress(matches, selections, 0);
      expect(progress).toBe(33);
    });

    it('should cap progress at 100', () => {
      const matches = [mockMatch];
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      const progress = calcBracketProgress(matches, selections, 100);
      expect(progress).toBe(100);
    });

    it('should return 0 for empty selections', () => {
      const matches = [mockMatch];
      const progress = calcBracketProgress(matches, [], 0);
      expect(progress).toBe(0);
    });
  });

  describe('filterMatchesByConferenceId', () => {
    it('should filter matches by conference ID', () => {
      const matches = [
        mockMatch,
        { ...mockMatch, matchId: 'match2', conferenceId: 2 },
        { ...mockMatch, matchId: 'match3', conferenceId: 1 },
      ];

      const result = filterMatchesByConferenceId(1, matches);
      expect(result).toHaveLength(2);
      expect(result.every((m) => m.conferenceId === 1)).toBe(true);
    });

    it('should return empty array when no matches found', () => {
      const matches = [mockMatch];
      const result = filterMatchesByConferenceId(999, matches);
      expect(result).toHaveLength(0);
    });
  });

  describe('isConferenceCompleted', () => {
    it('should return true when all conference matches are selected', () => {
      const matches = [
        mockMatch,
        { ...mockMatch, matchId: 'match2', conferenceId: 1 },
      ];
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      const result = isConferenceCompleted({
        conferenceId: 1,
        selections,
        matches,
      });

      expect(result).toBe(true);
    });

    it('should return false when not all matches are selected', () => {
      const matches = [
        mockMatch,
        { ...mockMatch, matchId: 'match2', conferenceId: 1 },
      ];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const result = isConferenceCompleted({
        conferenceId: 1,
        selections,
        matches,
      });

      expect(result).toBe(false);
    });

    it('should return false when no matches exist', () => {
      const result = isConferenceCompleted({
        conferenceId: 1,
        selections: [],
        matches: [],
      });

      expect(result).toBe(false);
    });
  });

  describe('isBracketCompleted', () => {
    it('should return true when all conferences are completed', () => {
      const conferences: StoreConferenceType[] = [
        {
          conferenceId: 1,
          name: 'Conference 1',
          align: ConferenceAlignEnum.left,
          rounds: {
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
          },
        },
      ];
      const matches = [mockMatch];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const result = isBracketCompleted({ conferences, matches, selections });
      expect(result).toBe(true);
    });
  });

  describe('transformRoundsGridIntoArray', () => {
    it('should flatten rounds object into array', () => {
      const rounds = {
        [CompetitionSlotsEnum.A]: [mockMatch],
        [CompetitionSlotsEnum.B]: [{ ...mockMatch, matchId: 'match2' }],
        [CompetitionSlotsEnum.C]: [],
        [CompetitionSlotsEnum.D]: [],
        [CompetitionSlotsEnum.E]: [],
        [CompetitionSlotsEnum.F]: [],
        [CompetitionSlotsEnum.G]: [],
        [CompetitionSlotsEnum.H]: [],
        [CompetitionSlotsEnum.I]: [],
        [CompetitionSlotsEnum.J]: [],
      };

      const result = transformRoundsGridIntoArray(rounds);
      expect(result).toHaveLength(2);
    });
  });

  describe('isFinalConfMatchAndNoSelection', () => {
    it('should return true for center align with no selection', () => {
      expect(
        isFinalConfMatchAndNoSelection('none', ConferenceAlignEnum.center)
      ).toBe(true);
    });

    it('should return false for left align', () => {
      expect(
        isFinalConfMatchAndNoSelection('none', ConferenceAlignEnum.left)
      ).toBe(false);
    });

    it('should return false when selection exists', () => {
      expect(
        isFinalConfMatchAndNoSelection('selection', ConferenceAlignEnum.center)
      ).toBe(false);
    });
  });

  describe('isTiebreakerButtonDisabled', () => {
    it('should return true when tiebreaker value is empty', () => {
      expect(isTiebreakerButtonDisabled('', true)).toBe(true);
    });

    it('should return true when bracket is not completed', () => {
      expect(isTiebreakerButtonDisabled('100', false)).toBe(true);
    });

    it('should return false when both conditions are met', () => {
      expect(isTiebreakerButtonDisabled('100', true)).toBe(false);
    });
  });

  describe('resetNeededMatchInMatchesByMatchId', () => {
    it('should replace match with new match data', () => {
      const matches = [mockMatch, { ...mockMatch, matchId: 'match2' }];
      const newMatch = { ...mockMatch, homeTeamName: 'Updated Team' };

      const result = resetNeededMatchInMatchesByMatchId(matches, newMatch);

      expect(result[0].homeTeamName).toBe('Updated Team');
      expect(result[1].matchId).toBe('match2');
    });
  });

  describe('nullifyHomeTeamMatch', () => {
    it('should nullify home team properties', () => {
      const result = nullifyHomeTeamMatch(mockMatch);

      expect(result.homeTeamName).toBeNull();
      expect(result.homeTeamId).toBeNull();
      expect(result.homeTeamRank).toBeNull();
      expect(result.homeTeamLogo).toBeNull();
      expect(result.homeTeamStats).toEqual([]);
      expect(result.awayTeamName).toBe('Team 2');
    });
  });

  describe('nullifyAwayTeamMatch', () => {
    it('should nullify away team properties', () => {
      const result = nullifyAwayTeamMatch(mockMatch);

      expect(result.awayTeamName).toBeNull();
      expect(result.awayTeamId).toBeNull();
      expect(result.awayTeamRank).toBeNull();
      expect(result.awayTeamLogo).toBeNull();
      expect(result.awayTeamStats).toEqual([]);
      expect(result.homeTeamName).toBe('Team 1');
    });
  });

  describe('isSelectionsHaveNotBeenChanged', () => {
    it('should return true when selections match initial selections', () => {
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];
      const initialSelections: MatchSelectionType[] = [
        { matchId: 'match1', winnerTeamId: 'team1' } as MatchSelectionType,
        { matchId: 'match2', winnerTeamId: 'team2' } as MatchSelectionType,
      ];

      expect(
        isSelectionsHaveNotBeenChanged(selections, initialSelections)
      ).toBe(true);
    });

    it('should return false when selections have changed', () => {
      const selections = [
        { matchId: 'match1', winnerTeamId: 'team2' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];
      const initialSelections: MatchSelectionType[] = [
        { matchId: 'match1', winnerTeamId: 'team1' } as MatchSelectionType,
        { matchId: 'match2', winnerTeamId: 'team2' } as MatchSelectionType,
      ];

      expect(
        isSelectionsHaveNotBeenChanged(selections, initialSelections)
      ).toBe(false);
    });
  });

  describe('renderConnectorBorderStylesByAlign', () => {
    it('should return no border for size <= 1', () => {
      const result = renderConnectorBorderStylesByAlign(
        1,
        ConferenceAlignEnum.left
      );
      expect(result).toEqual({ border: '0' });
    });

    it('should return right-aligned borders', () => {
      const result = renderConnectorBorderStylesByAlign(
        2,
        ConferenceAlignEnum.right
      );
      expect(result.borderRight).toBe('0');
      expect(result.borderLeft).toBe('2px solid');
    });

    it('should return left-aligned borders', () => {
      const result = renderConnectorBorderStylesByAlign(
        2,
        ConferenceAlignEnum.left
      );
      expect(result.borderLeft).toBe('0');
      expect(result.borderRight).toBe('2px solid');
    });
  });

  describe('renderConnectorBorderPseudoAfterStylesByAlignChakra', () => {
    it('should return left 0 for size <= 1', () => {
      const result = renderConnectorBorderPseudoAfterStylesByAlignChakra(
        1,
        ConferenceAlignEnum.left
      );
      expect(result).toEqual({ left: '0' });
    });

    it('should return right position for right align', () => {
      const result = renderConnectorBorderPseudoAfterStylesByAlignChakra(
        2,
        ConferenceAlignEnum.right
      );
      expect(result).toEqual({ right: '12px' });
    });

    it('should return left position for left align', () => {
      const result = renderConnectorBorderPseudoAfterStylesByAlignChakra(
        2,
        ConferenceAlignEnum.left
      );
      expect(result).toEqual({ left: '12px' });
    });
  });

  describe('connectorBorderRadiusByAlign', () => {
    it('should have correct border radius for each alignment', () => {
      expect(connectorBorderRadiusByAlign[ConferenceAlignEnum.left]).toBe(
        '0 8px 8px 0'
      );
      expect(connectorBorderRadiusByAlign[ConferenceAlignEnum.right]).toBe(
        '8px 0 0 8px'
      );
      expect(connectorBorderRadiusByAlign[ConferenceAlignEnum.center]).toBe(
        '0 8px 8px 0'
      );
    });
  });

  describe('connectorFloatByAlign', () => {
    it('should have correct float for each alignment', () => {
      expect(connectorFloatByAlign[ConferenceAlignEnum.left]).toBe('left');
      expect(connectorFloatByAlign[ConferenceAlignEnum.right]).toBe('right');
      expect(connectorFloatByAlign[ConferenceAlignEnum.center]).toBe('left');
    });
  });

  describe('isTeamEliminatedInPreviousRound', () => {
    it('should return false for first round matches (no previous rounds)', () => {
      const currentMatch = { ...mockMatch, roundId: 1 };
      const matches = [currentMatch];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch,
      });

      expect(result).toBe(false);
    });

    it('should return true when team lost in a previous round', () => {
      const round1Match = {
        ...mockMatch,
        matchId: 'match1',
        roundId: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerTeamId: 'team2', // team1 lost
      };

      const round2Match = {
        ...mockMatch,
        matchId: 'match2',
        roundId: 2,
        homeTeamId: 'team1',
        awayTeamId: 'team3',
        winnerTeamId: null,
      };

      const matches = [round1Match, round2Match];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch: round2Match,
      });

      expect(result).toBe(true);
    });

    it('should return false when team won in previous round', () => {
      const round1Match = {
        ...mockMatch,
        matchId: 'match1',
        roundId: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerTeamId: 'team1', // team1 won
      };

      const round2Match = {
        ...mockMatch,
        matchId: 'match2',
        roundId: 2,
        homeTeamId: 'team1',
        awayTeamId: 'team3',
        winnerTeamId: null,
      };

      const matches = [round1Match, round2Match];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch: round2Match,
      });

      expect(result).toBe(false);
    });

    it('should return false when team has not played in previous rounds', () => {
      const round1Match = {
        ...mockMatch,
        matchId: 'match1',
        roundId: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerTeamId: 'team1',
      };

      const round2Match = {
        ...mockMatch,
        matchId: 'match2',
        roundId: 2,
        homeTeamId: 'team3',
        awayTeamId: 'team4',
        winnerTeamId: null,
      };

      const matches = [round1Match, round2Match];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team3',
        matches,
        currentMatch: round2Match,
      });

      expect(result).toBe(false);
    });

    it('should return false when previous match has no winner yet', () => {
      const round1Match = {
        ...mockMatch,
        matchId: 'match1',
        roundId: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerTeamId: null, // no winner yet
      };

      const round2Match = {
        ...mockMatch,
        matchId: 'match2',
        roundId: 2,
        homeTeamId: 'team1',
        awayTeamId: 'team3',
        winnerTeamId: null,
      };

      const matches = [round1Match, round2Match];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch: round2Match,
      });

      expect(result).toBe(false);
    });

    it('should return false when teamId is null', () => {
      const currentMatch = { ...mockMatch, roundId: 2 };
      const matches = [currentMatch];

      const result = isTeamEliminatedInPreviousRound({
        teamId: null,
        matches,
        currentMatch,
      });

      expect(result).toBe(false);
    });

    it('should return false when currentMatch has no roundId', () => {
      const currentMatch = { ...mockMatch, roundId: null };
      const matches = [currentMatch];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch,
      });

      expect(result).toBe(false);
    });

    it('should check multiple previous rounds and find elimination', () => {
      const round1Match = {
        ...mockMatch,
        matchId: 'match1',
        roundId: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerTeamId: 'team2', // team1 lost in round 1
      };

      const round2Match = {
        ...mockMatch,
        matchId: 'match2',
        roundId: 2,
        homeTeamId: 'team3',
        awayTeamId: 'team4',
        winnerTeamId: 'team3',
      };

      const round3Match = {
        ...mockMatch,
        matchId: 'match3',
        roundId: 3,
        homeTeamId: 'team1', // team1 appears in round 3
        awayTeamId: 'team5',
        winnerTeamId: null,
      };

      const matches = [round1Match, round2Match, round3Match];

      const result = isTeamEliminatedInPreviousRound({
        teamId: 'team1',
        matches,
        currentMatch: round3Match,
      });

      expect(result).toBe(true);
    });
  });

  describe('createRoundsGridByConferences', () => {
    it('should create rounds grid from matches and conferences', () => {
      const conferences: ConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
        },
      ];

      const matches = [
        { ...mockMatch, slot: 'A:1', conferenceId: 1 },
        { ...mockMatch, matchId: 'match2', slot: 'B:1', conferenceId: 1 },
      ];

      const result = createRoundsGridByConferences({ matches, conferences });

      expect(result[0].rounds.A).toHaveLength(1);
      expect(result[0].rounds.B).toHaveLength(1);
      expect(result[0].rounds.C).toHaveLength(0);
    });

    it('should handle empty matches', () => {
      const conferences: ConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
        },
      ];

      const result = createRoundsGridByConferences({
        matches: [],
        conferences,
      });

      expect(result[0].rounds.A).toHaveLength(0);
    });

    it('should filter matches by conference', () => {
      const conferences: ConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
        },
        {
          conferenceId: 2,
          name: 'West',
          align: ConferenceAlignEnum.right,
        },
      ];

      const matches = [
        { ...mockMatch, slot: 'A:1', conferenceId: 1 },
        { ...mockMatch, matchId: 'match2', slot: 'A:1', conferenceId: 2 },
      ];

      const result = createRoundsGridByConferences({ matches, conferences });

      expect(result[0].rounds.A).toHaveLength(1);
      expect(result[0].rounds.A[0].conferenceId).toBe(1);
      expect(result[1].rounds.A).toHaveLength(1);
      expect(result[1].rounds.A[0].conferenceId).toBe(2);
    });
  });

  describe('isAllConferencesExceptFinalCompleted', () => {
    it('should return true when all non-final conferences are completed', () => {
      const conferences: StoreConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
          rounds: {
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
          },
        },
        {
          conferenceId: 2,
          name: 'Final',
          align: ConferenceAlignEnum.center,
          rounds: {
            [CompetitionSlotsEnum.A]: [mockMatch],
            [CompetitionSlotsEnum.B]: [],
            [CompetitionSlotsEnum.C]: [],
            [CompetitionSlotsEnum.D]: [],
            [CompetitionSlotsEnum.E]: [],
            [CompetitionSlotsEnum.F]: [],
            [CompetitionSlotsEnum.G]: [],
            [CompetitionSlotsEnum.H]: [],
            [CompetitionSlotsEnum.I]: [],
            [CompetitionSlotsEnum.J]: [],
          },
        },
      ];

      const matches = [{ ...mockMatch, conferenceId: 1 }];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const result = isAllConferencesExceptFinalCompleted({
        conferences,
        matches,
        selections,
      });

      expect(result).toBe(true);
    });

    it('should return false when non-final conference is not completed', () => {
      const conferences: StoreConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
          rounds: {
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
          },
        },
      ];

      const matches = [
        { ...mockMatch, conferenceId: 1 },
        { ...mockMatch, matchId: 'match2', conferenceId: 1 },
      ];
      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const result = isAllConferencesExceptFinalCompleted({
        conferences,
        matches,
        selections,
      });

      expect(result).toBe(false);
    });
  });

  describe('setTeamInNeededSlotNextMatch', () => {
    it('should set home team when position is even', () => {
      const result = setTeamInNeededSlotNextMatch({
        foundMatch: mockMatch,
        winnerTeamId: 'team1',
        posOfCurrSlot: 2,
      });

      expect(result.homeTeamId).toBe('team1');
      expect(result.homeTeamName).toBe('Team 1');
      expect(result.awayTeamId).toBeUndefined();
    });

    it('should set away team when position is odd', () => {
      const result = setTeamInNeededSlotNextMatch({
        foundMatch: mockMatch,
        winnerTeamId: 'team1',
        posOfCurrSlot: 3,
      });

      expect(result.awayTeamId).toBe('team1');
      expect(result.awayTeamName).toBe('Team 1');
      expect(result.homeTeamId).toBeUndefined();
    });

    it('should handle away team winner', () => {
      const result = setTeamInNeededSlotNextMatch({
        foundMatch: mockMatch,
        winnerTeamId: 'team2',
        posOfCurrSlot: 2,
      });

      expect(result.homeTeamId).toBe('team2');
      expect(result.homeTeamName).toBe('Team 2');
    });

    it('should return empty object when foundMatch is undefined', () => {
      const result = setTeamInNeededSlotNextMatch({
        foundMatch: undefined,
        winnerTeamId: 'team1',
        posOfCurrSlot: 2,
      });

      expect(result).toEqual({});
    });
  });

  describe('moveArrItemToCenterOfArr', () => {
    it('should move item to center of array', () => {
      const arr = [
        { ...mockMatch, matchId: 'match1', conferenceId: 1 },
        { ...mockMatch, matchId: 'match2', conferenceId: 2 },
        { ...mockMatch, matchId: 'match3', conferenceId: 3 },
      ];
      const item = arr[0];

      const result = moveArrItemToCenterOfArr(arr, item);

      expect(result[1].matchId).toBe('match1');
    });

    it('should return original array when item is undefined', () => {
      const arr = [mockMatch];
      const result = moveArrItemToCenterOfArr(arr, undefined);

      expect(result).toEqual(arr);
    });

    it('should return original array when item not found', () => {
      const arr = [mockMatch];
      const item = { ...mockMatch, conferenceId: 999 };

      const result = moveArrItemToCenterOfArr(arr, item);

      expect(result).toEqual(arr);
    });
  });

  describe('setNewBodyForHomeTeamMatch', () => {
    it('should set home team from away team of previous match', () => {
      const currentMatch = {
        ...mockMatch,
        matchId: 'current',
        homeTeamId: null,
        homeTeamName: null,
      };
      const prevMatch = mockMatch;

      const result = setNewBodyForHomeTeamMatch({
        currentRoundMatch: currentMatch,
        isAwayTeam: true,
        prevRoundMatch: prevMatch,
      });

      expect(result.homeTeamId).toBe('team2');
      expect(result.homeTeamName).toBe('Team 2');
    });

    it('should set home team from home team of previous match', () => {
      const currentMatch = {
        ...mockMatch,
        matchId: 'current',
        homeTeamId: null,
        homeTeamName: null,
      };
      const prevMatch = mockMatch;

      const result = setNewBodyForHomeTeamMatch({
        currentRoundMatch: currentMatch,
        isAwayTeam: false,
        prevRoundMatch: prevMatch,
      });

      expect(result.homeTeamId).toBe('team1');
      expect(result.homeTeamName).toBe('Team 1');
    });
  });

  describe('setNewBodyForAwayTeamMatch', () => {
    it('should set away team from away team of previous match', () => {
      const currentMatch = {
        ...mockMatch,
        matchId: 'current',
        awayTeamId: null,
        awayTeamName: null,
      };
      const prevMatch = mockMatch;

      const result = setNewBodyForAwayTeamMatch({
        currentRoundMatch: currentMatch,
        isAwayTeam: true,
        prevRoundMatch: prevMatch,
      });

      expect(result.awayTeamId).toBe('team2');
      expect(result.awayTeamName).toBe('Team 2');
    });

    it('should set away team from home team of previous match', () => {
      const currentMatch = {
        ...mockMatch,
        matchId: 'current',
        awayTeamId: null,
        awayTeamName: null,
      };
      const prevMatch = mockMatch;

      const result = setNewBodyForAwayTeamMatch({
        currentRoundMatch: currentMatch,
        isAwayTeam: false,
        prevRoundMatch: prevMatch,
      });

      expect(result.awayTeamId).toBe('team1');
      expect(result.awayTeamName).toBe('Team 1');
    });
  });

  describe('isPrevRoundAllSelected', () => {
    it('should return true when all previous round matches are selected', () => {
      const conferences: StoreConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
          rounds: {
            [CompetitionSlotsEnum.A]: [],
            [CompetitionSlotsEnum.B]: [],
            [CompetitionSlotsEnum.C]: [],
            [CompetitionSlotsEnum.D]: [
              { ...mockMatch, slot: 'D:1' },
              { ...mockMatch, matchId: 'match2', slot: 'D:2' },
            ],
            [CompetitionSlotsEnum.E]: [],
            [CompetitionSlotsEnum.F]: [],
            [CompetitionSlotsEnum.G]: [],
            [CompetitionSlotsEnum.H]: [],
            [CompetitionSlotsEnum.I]: [],
            [CompetitionSlotsEnum.J]: [],
          },
        },
      ];

      const selections = [
        { matchId: 'match1', winnerTeamId: 'team1' },
        { matchId: 'match2', winnerTeamId: 'team2' },
      ];

      const result = isPrevRoundAllSelected({
        conferences,
        lastFilledSlot: { conferenceId: 1, slot: 'D' },
        selections,
        selectedConferenceId: 1,
      });

      expect(result).toBe(true);
    });

    it('should return false when not all previous round matches are selected', () => {
      const conferences: StoreConferenceType[] = [
        {
          conferenceId: 1,
          name: 'East',
          align: ConferenceAlignEnum.left,
          rounds: {
            [CompetitionSlotsEnum.A]: [],
            [CompetitionSlotsEnum.B]: [],
            [CompetitionSlotsEnum.C]: [],
            [CompetitionSlotsEnum.D]: [
              { ...mockMatch, slot: 'D:1' },
              { ...mockMatch, matchId: 'match2', slot: 'D:2' },
            ],
            [CompetitionSlotsEnum.E]: [
              { ...mockMatch, matchId: 'match3', slot: 'E:1' },
              { ...mockMatch, matchId: 'match4', slot: 'E:2' },
            ],
            [CompetitionSlotsEnum.F]: [],
            [CompetitionSlotsEnum.G]: [],
            [CompetitionSlotsEnum.H]: [],
            [CompetitionSlotsEnum.I]: [],
            [CompetitionSlotsEnum.J]: [],
          },
        },
      ];

      const selections = [{ matchId: 'match1', winnerTeamId: 'team1' }];

      const result = isPrevRoundAllSelected({
        conferences,
        lastFilledSlot: { conferenceId: 1, slot: 'D' },
        selections,
        selectedConferenceId: 1,
      });

      expect(result).toBe(false);
    });

    it('should return false when lastFilledSlot is undefined', () => {
      const conferences: StoreConferenceType[] = [];
      const selections: Partial<MatchSelectionType>[] = [];

      const result = isPrevRoundAllSelected({
        conferences,
        lastFilledSlot: undefined,
        selections,
        selectedConferenceId: 1,
      });

      expect(result).toBe(false);
    });
  });
});
