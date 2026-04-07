import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets';
import type { Bracket } from '@/api/brackets/types';

import { useCardsData } from '../useCardsData';

// Mock useGetBracketsQuery
vi.mock('@/api/brackets/getBrackets', () => ({
  useGetBracketsQuery: vi.fn(),
}));

const mockUseGetBracketsQuery = vi.mocked(useGetBracketsQuery);

const createMockBracket = (overrides: Partial<Bracket> = {}): Bracket => ({
  id: 'bracket-1',
  name: 'Test Bracket',
  description: 'Test description',
  status: 'active',
  opensAt: '2026-01-01T00:00:00Z',
  closesAt: '2026-02-01T00:00:00Z',
  tournamentStart: '2026-03-01T00:00:00Z',
  tournamentEnd: '2026-04-01T00:00:00Z',
  createdAt: '2025-12-01T00:00:00Z',
  updatedAt: '2025-12-15T00:00:00Z',
  theme: {
    id: 'theme-1',
    themeMode: 'dark',
    primaryColor: '#FF0000',
    logoUrl: 'https://example.com/logo.png',
    backgroundUrl: 'https://example.com/background.jpg',
  },
  tournament: {
    id: 'tournament-1',
    name: 'March Madness 2026',
    description: 'Tournament description',
    bracketSize: 64,
    teams: [],
    brackets: [],
    tournamentStart: '2026-03-01T00:00:00Z',
    tournamentEnd: '2026-04-01T00:00:00Z',
    createdAt: '2025-12-01T00:00:00Z',
    updatedAt: '2025-12-15T00:00:00Z',
    twoSided: false,
    rounds: [],
  },
  ...overrides,
});

describe('useCardsData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty array when no brackets data', () => {
    mockUseGetBracketsQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useGetBracketsQuery>);

    const { result } = renderHook(() => useCardsData());

    expect(result.current).toEqual([]);
  });

  it('maps bracket data to card props correctly', () => {
    const mockBracket = createMockBracket();

    mockUseGetBracketsQuery.mockReturnValue({
      data: [mockBracket],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useGetBracketsQuery>);

    const { result } = renderHook(() => useCardsData());

    expect(result.current).toHaveLength(1);
    expect(result.current[0]).toMatchObject({
      id: 'bracket-1',
      title: 'Test Bracket',
      imageUrl: 'https://example.com/background.jpg',
    });
  });

  it('uses empty string for imageUrl when backgroundUrl is null', () => {
    const mockBracket = createMockBracket({
      theme: {
        id: 'theme-1',
        themeMode: 'dark',
        primaryColor: '#FF0000',
        logoUrl: null,
        backgroundUrl: null,
      },
    });

    mockUseGetBracketsQuery.mockReturnValue({
      data: [mockBracket],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useGetBracketsQuery>);

    const { result } = renderHook(() => useCardsData());

    expect(result.current[0].imageUrl).toBe('');
  });

  it('maps multiple brackets correctly', () => {
    const mockBracket1 = createMockBracket({
      id: 'bracket-1',
      name: 'Bracket A',
    });

    const mockBracket2 = createMockBracket({
      id: 'bracket-2',
      name: 'Bracket B',
    });

    mockUseGetBracketsQuery.mockReturnValue({
      data: [mockBracket1, mockBracket2],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useGetBracketsQuery>);

    const { result } = renderHook(() => useCardsData());

    expect(result.current).toHaveLength(2);
    expect(result.current[0].title).toBe('Bracket A');
    expect(result.current[1].title).toBe('Bracket B');
  });

  it('spreads bracket properties onto card props', () => {
    const mockBracket = createMockBracket({
      description: 'Custom bracket description',
    });

    mockUseGetBracketsQuery.mockReturnValue({
      data: [mockBracket],
      isLoading: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useGetBracketsQuery>);

    const { result } = renderHook(() => useCardsData());

    expect(result.current[0].description).toBe('Custom bracket description');
  });
});
