import { describe, expect, it } from 'vitest';

import { BracketAdapter } from '@/api/brackets/BracketAdapter';
import {
  BracketWithDetails,
  GetBracketResponse,
  Region,
  V2MatchType,
} from '@/api/brackets/types';
import { CreateSelectionsReqBodyV1 } from '@/api/user-selections/types';
import { GetSelectionsResV2 } from '@/api/user-selections/types';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

describe('BracketAdapter', () => {
  describe('adapt', () => {
    it('should transform GetBracketResponse to GetMatchesRes', () => {
      const mockBracket: GetBracketResponse = {
        matchups: [
          {
            id: 'match1',
            homeTeamId: 'team1',
            awayTeamId: 'team2',
            homeTeam: { name: 'Team 1', seed: 1 },
            awayTeam: { name: 'Team 2', seed: 2 },
            region: { id: '1', name: 'Region 1' },
            round: { id: '1', name: 'Round 1' },
            slot: '1',
          },
        ],
        regions: [
          { id: '1', name: 'Region 1' },
          { id: '2', name: 'Region 2' },
        ],
        bracket: {
          id: 'bracket1',
          closesAt: '2024-03-01T00:00:00Z',
          opensAt: '2024-02-01T00:00:00Z',
          tournament: { id: 'tournament1', name: 'Tournament 1' },
          template: {
            tiebreakerAnswer: '100',
            tiebreakerQuestion: 'What will be the score?',
          },
          theme: {
            primaryColor: '#FF0000',
            secondaryColor: '#00FF00',
            themeMode: 'light',
          },
        },
      };

      const result = BracketAdapter.adapt(mockBracket);

      expect(result).toHaveProperty('matches');
      expect(result).toHaveProperty('conferences');
      expect(result).toHaveProperty('bracketSetting');
      expect(result.matches).toHaveLength(1);
      expect(result.conferences).toHaveLength(1);
      expect(result.bracketSetting.bracketId).toBe('bracket1');
    });
  });

  describe('transformMatches', () => {
    it('should transform V2MatchType to MatchType', () => {
      const mockMatches: V2MatchType[] = [
        {
          id: 'match1',
          tournamentId: 'tournament1',
          position: 1,
          homeTeamId: 'team1',
          awayTeamId: 'team2',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: { id: 'team1', name: 'Team 1', seed: 1 },
          awayTeam: { id: 'team2', name: 'Team 2', seed: 2 },
          region: { id: '1', name: 'Region 1' },
          round: { id: '1', name: 'Round 1' },
          slot: '1',
        },
        {
          id: 'match2',
          tournamentId: 'tournament1',
          position: 2,
          homeTeamId: 'team3',
          awayTeamId: 'team4',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: { id: 'team3', name: 'Team 3', seed: 3 },
          awayTeam: { id: 'team4', name: 'Team 4', seed: 4 },
          region: { id: '2', name: 'Region 2' },
          round: { id: '2', name: 'Round 2' },
          slot: '2',
        },
      ];

      const mockBracket: BracketWithDetails = {
        id: 'bracket1',
        tournament: {
          id: 'tournament1',
          name: 'Tournament 1',
          description: 'Test tournament',
          bracketSize: 64,
          teams: [],
          brackets: [],
          tournamentStart: '2024-03-01T00:00:00Z',
          tournamentEnd: '2024-04-01T00:00:00Z',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
          twoSided: false,
          rounds: [],
        },
        theme: {
          id: 'theme1',
          themeMode: 'light',
          primaryColor: '#FF0000',
          logoUrl: null,
          backgroundUrl: null,
        },
        name: 'Test Bracket',
        description: 'Test description',
        opensAt: '2024-02-01T00:00:00Z',
        closesAt: '2024-03-01T00:00:00Z',
        tournamentStart: '2024-03-01T00:00:00Z',
        tournamentEnd: '2024-04-01T00:00:00Z',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        customer: null,
        template: {
          id: 'template1',
          name: 'Template 1',
          description: 'Test template',
          twoSided: false,
          bracketSize: 64,
          points: 100,
          tiebreakerQuestion: 'What will be the score?',
          tiebreakerAnswer: '100',
        },
      };

      const result = BracketAdapter.transformMatches(mockMatches, mockBracket);

      expect(result).toHaveLength(2);

      const firstMatch = result[0];
      expect(firstMatch.matchId).toBe('match1');
      expect(firstMatch.homeTeamId).toBe('team1');
      expect(firstMatch.awayTeamId).toBe('team2');
      expect(firstMatch.homeTeamName).toBe('Team 1');
      expect(firstMatch.awayTeamName).toBe('Team 2');
      expect(firstMatch.homeTeamRank).toBe(1);
      expect(firstMatch.awayTeamRank).toBe(2);
      expect(firstMatch.conferenceId).toBe(1);
      expect(firstMatch.conferenceName).toBe('Region 1');
      expect(firstMatch.roundId).toBe(1);
      expect(firstMatch.roundName).toBe('Round 1');
      expect(firstMatch.slot).toBe('1');
      expect(firstMatch.winnerTeamId).toBeNull();
      expect(firstMatch.result).toBeNull();
    });

    it('should handle missing team data', () => {
      const mockMatch: V2MatchType = {
        id: 'match1',
        tournamentId: 'tournament1',
        position: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerId: null,
        homeTeamScore: null,
        awayTeamScore: null,
        isComplete: false,
        homeTeam: null,
        awayTeam: null,
        region: { id: '1', name: 'Region 1' },
        round: { id: '1', name: 'Round 1' },
        slot: '1',
      };

      const mockBracket: BracketWithDetails = {
        id: 'bracket1',
        tournament: {
          id: 'tournament1',
          name: 'Tournament 1',
          description: 'Test tournament',
          bracketSize: 64,
          teams: [],
          brackets: [],
          tournamentStart: '2024-03-01T00:00:00Z',
          tournamentEnd: '2024-04-01T00:00:00Z',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
          twoSided: false,
          rounds: [],
        },
        theme: {
          id: 'theme1',
          themeMode: 'light',
          primaryColor: '#FF0000',
          logoUrl: null,
          backgroundUrl: null,
        },
        name: 'Test Bracket',
        description: 'Test description',
        opensAt: '2024-02-01T00:00:00Z',
        closesAt: '2024-03-01T00:00:00Z',
        tournamentStart: '2024-03-01T00:00:00Z',
        tournamentEnd: '2024-04-01T00:00:00Z',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        customer: null,
        template: {
          id: 'template1',
          name: 'Template 1',
          description: 'Test template',
          twoSided: false,
          bracketSize: 64,
          points: 100,
          tiebreakerQuestion: 'What will be the score?',
          tiebreakerAnswer: '100',
        },
      };

      const result = BracketAdapter.transformMatches([mockMatch], mockBracket);

      expect(result[0].homeTeamName).toBe('');
      expect(result[0].awayTeamName).toBe('');
      expect(result[0].homeTeamRank).toBeNull();
      expect(result[0].awayTeamRank).toBeNull();
    });

    it('should handle missing region data', () => {
      const mockMatch: V2MatchType = {
        id: 'match1',
        tournamentId: 'tournament1',
        position: 1,
        homeTeamId: 'team1',
        awayTeamId: 'team2',
        winnerId: null,
        homeTeamScore: null,
        awayTeamScore: null,
        isComplete: false,
        homeTeam: { id: 'team1', name: 'Team 1', seed: 1 },
        awayTeam: { id: 'team2', name: 'Team 2', seed: 2 },
        region: null,
        round: { id: '1', name: 'Round 1' },
        slot: '1',
      };

      const mockBracket: BracketWithDetails = {
        id: 'bracket1',
        tournament: {
          id: 'tournament1',
          name: 'Tournament 1',
          description: 'Test tournament',
          bracketSize: 64,
          teams: [],
          brackets: [],
          tournamentStart: '2024-03-01T00:00:00Z',
          tournamentEnd: '2024-04-01T00:00:00Z',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
          twoSided: false,
          rounds: [],
        },
        theme: {
          id: 'theme1',
          themeMode: 'light',
          primaryColor: '#FF0000',
          logoUrl: null,
          backgroundUrl: null,
        },
        name: 'Test Bracket',
        description: 'Test description',
        opensAt: '2024-02-01T00:00:00Z',
        closesAt: '2024-03-01T00:00:00Z',
        tournamentStart: '2024-03-01T00:00:00Z',
        tournamentEnd: '2024-04-01T00:00:00Z',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        customer: null,
        template: {
          id: 'template1',
          name: 'Template 1',
          description: 'Test template',
          twoSided: false,
          bracketSize: 64,
          points: 100,
          tiebreakerQuestion: 'What will be the score?',
          tiebreakerAnswer: '100',
        },
      };

      const result = BracketAdapter.transformMatches([mockMatch], mockBracket);

      expect(result[0].conferenceId).toBe(0);
      expect(result[0].conferenceName).toBe('');
    });
  });

  describe('transformToBracketSettings', () => {
    it('should transform BracketWithDetails to BracketSettingType', () => {
      const mockBracket: BracketWithDetails = {
        id: 'bracket1',
        closesAt: '2024-03-01T00:00:00Z',
        opensAt: '2024-02-01T00:00:00Z',
        tournament: { id: 'tournament1', name: 'Tournament 1' },
        template: {
          tiebreakerAnswer: '100',
          tiebreakerQuestion: 'What will be the score?',
        },
        theme: {
          primaryColor: '#FF0000',
          secondaryColor: '#00FF00',
          themeMode: 'light',
        },
      };

      const result = BracketAdapter.transformToBracketSettings(mockBracket);

      expect(result.bracketId).toBe('bracket1');
      expect(result.closeSelectionsUtc).toBe('2024-03-01T00:00:00Z');
      expect(result.openSelectionsUtc).toBe('2024-02-01T00:00:00Z');
      expect(result.competition).toBe('tournament1');
      expect(result.tournamentName).toBe('Tournament 1');
      expect(result.tiebreakerAnswer).toBe('100');
      expect(result.tiebreakerQuestion).toBe('What will be the score?');
      expect(result.theme).toEqual({
        primaryColor: '#FF0000',
        secondaryColor: '#00FF00',
        themeMode: 'light',
      });
    });

    it('should use default tiebreaker question when not provided', () => {
      const mockBracket: BracketWithDetails = {
        id: 'bracket1',
        closesAt: '2024-03-01T00:00:00Z',
        opensAt: '2024-02-01T00:00:00Z',
        tournament: { id: 'tournament1', name: 'Tournament 1' },
        template: {
          tiebreakerAnswer: '100',
          tiebreakerQuestion: '',
        },
        theme: {
          primaryColor: '#FF0000',
          secondaryColor: '#00FF00',
          themeMode: 'light',
        },
      };

      const result = BracketAdapter.transformToBracketSettings(mockBracket);

      expect(result.tiebreakerQuestion).toBe(
        'Predict the total points scored in the championship'
      );
    });
  });

  describe('transformToConferences', () => {
    it('should transform Region[] to ConferenceType[]', () => {
      const mockRegions: Region[] = [
        { id: '2', name: 'West', position: 'West' },
        { id: '1', name: 'East', position: 'East' },
        { id: '3', name: 'Final Four', position: 'Final Four' },
      ];

      const mockMatchups: V2MatchType[] = [
        {
          id: 'match1',
          tournamentId: 'tournament1',
          position: 1,
          homeTeamId: 'team1',
          awayTeamId: 'team2',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: null,
          awayTeam: null,
          region: { id: '1', name: 'East', position: 'East' },
          round: { id: '1', name: 'Round 1' },
        },
        {
          id: 'match2',
          tournamentId: 'tournament1',
          position: 2,
          homeTeamId: 'team3',
          awayTeamId: 'team4',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: null,
          awayTeam: null,
          region: { id: '2', name: 'West', position: 'West' },
          round: { id: '1', name: 'Round 1' },
        },
        {
          id: 'match3',
          tournamentId: 'tournament1',
          position: 3,
          homeTeamId: 'team5',
          awayTeamId: 'team6',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: null,
          awayTeam: null,
          region: { id: '3', name: 'Final Four', position: 'Final Four' },
          round: { id: '1', name: 'Round 1' },
        },
      ];

      const result = BracketAdapter.transformToConferences(
        mockRegions,
        mockMatchups
      );

      expect(result).toHaveLength(3);
      expect(result[0]).toEqual({
        conferenceId: 1,
        align: ConferenceAlignEnum.left,
        name: 'East',
      });
      expect(result[1]).toEqual({
        conferenceId: 2,
        align: ConferenceAlignEnum.left,
        name: 'West',
      });
      expect(result[2]).toEqual({
        conferenceId: 3,
        align: ConferenceAlignEnum.center,
        name: 'Final Four',
      });
    });

    it('should handle single region', () => {
      const mockRegions: Region[] = [
        { id: '1', name: 'Region A', position: 'Final Four' },
      ];

      const mockMatchups: V2MatchType[] = [
        {
          id: 'match1',
          tournamentId: 'tournament1',
          position: 1,
          homeTeamId: 'team1',
          awayTeamId: 'team2',
          winnerId: null,
          homeTeamScore: null,
          awayTeamScore: null,
          isComplete: false,
          homeTeam: null,
          awayTeam: null,
          region: { id: '1', name: 'Region A', position: 'Final Four' },
          round: { id: '1', name: 'Round 1' },
        },
      ];

      const result = BracketAdapter.transformToConferences(
        mockRegions,
        mockMatchups
      );

      expect(result).toHaveLength(1);
      expect(result[0].align).toBe(ConferenceAlignEnum.center);
    });
  });

  describe('transformToCreateSelectionsReqBodyV2', () => {
    it('should transform CreateSelectionsReqBodyV1 to CreateSelectionsReqBodyV2', () => {
      const mockSelectionsV1: CreateSelectionsReqBodyV1 = {
        answer: '100',
        selectionMatches: [
          {
            selectionMatchId: 'sel1',
            winnerTeamId: 'team1',
          },
          {
            selectionMatchId: 'sel2',
            winnerTeamId: 'team2',
          },
        ],
      };

      const result =
        BracketAdapter.transformToCreateSelectionsReqBodyV2(mockSelectionsV1);

      expect(result.tiebreakerAnswer).toBe('100');
      expect(result.selectionMatchups).toHaveLength(2);
      expect(result.selectionMatchups[0]).toEqual({
        matchupId: 'sel1',
        winnerTeamId: 'team1',
      });
      expect(result.selectionMatchups[1]).toEqual({
        matchupId: 'sel2',
        winnerTeamId: 'team2',
      });
    });
  });

  describe('transformToUserSelectionType', () => {
    it('should transform GetSelectionsResV2 to UserSelectionType', () => {
      const mockSelectionsV2: GetSelectionsResV2 = {
        userSelection: {
          userSelectionId: 'userSel1',
          userId: 'user1',
          bracketId: 'bracket1',
          tiebreakerAnswer: '100',
          points: 50,
          pointStats: [
            { roundId: 1, regionId: 1, points: 10 },
            { roundId: 2, regionId: 1, points: 20 },
          ],
          selectionMatchups: [
            {
              selectionMatchupId: 'sel1',
              userSelectionId: 'userSel1',
              matchupId: 'match1',
              winnerTeamId: 'team1',
              isCorrect: true,
            },
            {
              selectionMatchupId: 'sel2',
              userSelectionId: 'userSel1',
              matchupId: 'match2',
              winnerTeamId: 'team2',
              isCorrect: false,
            },
          ],
        },
      };

      const result =
        BracketAdapter.transformToUserSelectionType(mockSelectionsV2);

      expect(result.userSelectionId).toBe('userSel1');
      expect(result.userId).toBe('user1');
      expect(result.competition).toBe('bracket1');
      expect(result.answer).toBe('100');
      expect(result.points).toBe(50);
      expect(result.selectionMatches).toHaveLength(2);
      expect(result.selectionMatches[0]).toEqual({
        selectionMatchId: 'sel1',
        userSelectionId: 'userSel1',
        matchId: 'match1',
        winnerTeamId: 'team1',
        isCorrect: true,
      });
      expect(result.selectionMatches[1]).toEqual({
        selectionMatchId: 'sel2',
        userSelectionId: 'userSel1',
        matchId: 'match2',
        winnerTeamId: 'team2',
        isCorrect: false,
      });
      expect(result.pointStats).toHaveLength(2);
      expect(result.pointStats[0]).toEqual({
        roundId: 1,
        regionId: 1,
        points: 10,
      });
      expect(result.pointStats[1]).toEqual({
        roundId: 2,
        regionId: 1,
        points: 20,
      });
    });
  });
});
