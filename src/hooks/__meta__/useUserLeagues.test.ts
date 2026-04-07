import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserLeagues } from '../useUserLeagues';

// Mock useGetUserLeaguesQuery
vi.mock('@/api/leagues/getUserLeagues', () => ({
  useGetUserLeaguesQuery: vi.fn(),
}));

import { useGetUserLeaguesQuery } from '@/api/leagues/getUserLeagues';

const mockUseGetUserLeaguesQuery = vi.mocked(useGetUserLeaguesQuery);

describe('useUserLeagues', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty leagues array when no data', () => {
    mockUseGetUserLeaguesQuery.mockReturnValue({
      data: undefined,
      isError: false,
      isLoading: false,
      isFetching: false,
    } as unknown as ReturnType<typeof useGetUserLeaguesQuery>);

    const { result } = renderHook(() => useUserLeagues());

    expect(result.current.leagues).toEqual([]);
    expect(result.current.isUserLeaguesExists).toBe(false);
  });

  it('returns leagues when data exists', () => {
    const mockLeagues = [
      { id: '1', name: 'League 1' },
      { id: '2', name: 'League 2' },
    ];

    mockUseGetUserLeaguesQuery.mockReturnValue({
      data: { leagues: mockLeagues },
      isError: false,
      isLoading: false,
      isFetching: false,
    } as unknown as ReturnType<typeof useGetUserLeaguesQuery>);

    const { result } = renderHook(() => useUserLeagues());

    expect(result.current.leagues).toEqual(mockLeagues);
    expect(result.current.isUserLeaguesExists).toBe(true);
  });

  it('returns isUserLeaguesExists as false when leagues array is empty', () => {
    mockUseGetUserLeaguesQuery.mockReturnValue({
      data: { leagues: [] },
      isError: false,
      isLoading: false,
      isFetching: false,
    } as unknown as ReturnType<typeof useGetUserLeaguesQuery>);

    const { result } = renderHook(() => useUserLeagues());

    expect(result.current.isUserLeaguesExists).toBe(false);
  });

  it('returns loading state', () => {
    mockUseGetUserLeaguesQuery.mockReturnValue({
      data: undefined,
      isError: false,
      isLoading: true,
      isFetching: true,
    } as unknown as ReturnType<typeof useGetUserLeaguesQuery>);

    const { result } = renderHook(() => useUserLeagues());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isFetching).toBe(true);
  });

  it('returns error state', () => {
    mockUseGetUserLeaguesQuery.mockReturnValue({
      data: undefined,
      isError: true,
      isLoading: false,
      isFetching: false,
    } as unknown as ReturnType<typeof useGetUserLeaguesQuery>);

    const { result } = renderHook(() => useUserLeagues());

    expect(result.current.isError).toBe(true);
  });
});
