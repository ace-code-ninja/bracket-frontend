import { describe, expect, it } from 'vitest';

import {
  findOpenBracketEarliestDate,
  findCloseBracketEarliestDate,
  findCloseBracketLatestDate,
} from '@/utils/findDate';
import { Bracket } from '@/api/brackets/types';

describe('findDate', () => {
  const createMockBracket = (opensAt: string, closesAt: string): Bracket => ({
    id: 'bracket-1',
    tournament: {
      id: 'tournament-1',
      name: 'Test Tournament',
      description: 'Test description',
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
      id: 'theme-1',
      themeMode: 'light',
      primaryColor: '#FF0000',
      logoUrl: null,
      backgroundUrl: null,
    },
    name: 'Test Bracket',
    description: 'Test description',
    opensAt,
    closesAt,
    tournamentStart: '2024-03-01T00:00:00Z',
    tournamentEnd: '2024-04-01T00:00:00Z',
    status: 'active',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  });

  describe('findOpenBracketEarliestDate', () => {
    it('should return null for empty array', () => {
      const result = findOpenBracketEarliestDate([]);
      expect(result).toBeNull();
    });

    it('should return null for null input', () => {
      const result = findOpenBracketEarliestDate(null as any);
      expect(result).toBeNull();
    });

    it('should return null for undefined input', () => {
      const result = findOpenBracketEarliestDate(undefined as any);
      expect(result).toBeNull();
    });

    it('should return the earliest open date from single bracket', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
      ];

      const result = findOpenBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-15T00:00:00.000Z');
    });

    it('should return the earliest open date from multiple brackets', () => {
      const brackets = [
        createMockBracket('2024-03-20T00:00:00Z', '2024-03-25T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
        createMockBracket('2024-03-18T00:00:00Z', '2024-03-23T00:00:00Z'),
      ];

      const result = findOpenBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-15T00:00:00.000Z');
    });

    it('should handle brackets with same open dates', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-25T00:00:00Z'),
      ];

      const result = findOpenBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-15T00:00:00.000Z');
    });
  });

  describe('findCloseBracketEarliestDate', () => {
    it('should return null for empty array', () => {
      const result = findCloseBracketEarliestDate([]);
      expect(result).toBeNull();
    });

    it('should return null for null input', () => {
      const result = findCloseBracketEarliestDate(null as any);
      expect(result).toBeNull();
    });

    it('should return null for undefined input', () => {
      const result = findCloseBracketEarliestDate(undefined as any);
      expect(result).toBeNull();
    });

    it('should return the earliest close date from single bracket', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
      ];

      const result = findCloseBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-20T00:00:00.000Z');
    });

    it('should return the earliest close date from multiple brackets', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-25T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-23T00:00:00Z'),
      ];

      const result = findCloseBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-20T00:00:00.000Z');
    });

    it('should handle brackets with same close dates', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
        createMockBracket('2024-03-10T00:00:00Z', '2024-03-20T00:00:00Z'),
      ];

      const result = findCloseBracketEarliestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-20T00:00:00.000Z');
    });
  });

  describe('findCloseBracketLatestDate', () => {
    it('should return null for empty array', () => {
      const result = findCloseBracketLatestDate([]);
      expect(result).toBeNull();
    });

    it('should return null for null input', () => {
      const result = findCloseBracketLatestDate(null as any);
      expect(result).toBeNull();
    });

    it('should return null for undefined input', () => {
      const result = findCloseBracketLatestDate(undefined as any);
      expect(result).toBeNull();
    });

    it('should return the latest close date from single bracket', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
      ];

      const result = findCloseBracketLatestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-20T00:00:00.000Z');
    });

    it('should return the latest close date from multiple brackets', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-20T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-25T00:00:00Z'),
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-23T00:00:00Z'),
      ];

      const result = findCloseBracketLatestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-25T00:00:00.000Z');
    });

    it('should handle brackets with same close dates', () => {
      const brackets = [
        createMockBracket('2024-03-15T00:00:00Z', '2024-03-25T00:00:00Z'),
        createMockBracket('2024-03-10T00:00:00Z', '2024-03-25T00:00:00Z'),
      ];

      const result = findCloseBracketLatestDate(brackets);

      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toBe('2024-03-25T00:00:00.000Z');
    });
  });
});
