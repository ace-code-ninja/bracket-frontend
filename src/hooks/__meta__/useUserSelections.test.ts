import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserSelections } from '../useUserSelections';

// Mock dependencies
vi.mock('@/api/user-selections/getSelections', () => ({
  useGetSelectionsQuery: vi.fn(),
}));

vi.mock('@/components/ui/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

vi.mock('@/hooks/useModals', () => ({
  useModals: () => ({
    setIsLoginModalOpen: vi.fn(),
  }),
}));

vi.mock('@/store/zustand/useAuth.store', () => ({
  useAuthStore: () => ({
    clearAuth: vi.fn(),
  }),
}));

import { useGetSelectionsQuery } from '@/api/user-selections/getSelections';

const mockUseGetSelectionsQuery = vi.mocked(useGetSelectionsQuery);

describe('useUserSelections', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty userSelections when no data', () => {
    mockUseGetSelectionsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isFetching: false,
      isError: false,
      error: null,
      failureReason: null,
    } as unknown as ReturnType<typeof useGetSelectionsQuery>);

    const { result } = renderHook(() => useUserSelections());

    expect(result.current.userSelections).toEqual([]);
    expect(result.current.isUserSelectionsExists).toBe(false);
  });

  it('returns userSelections when data exists', () => {
    const mockSelections = [
      { id: '1', competition: 'bracket-1', selections: [] },
    ];

    mockUseGetSelectionsQuery.mockReturnValue({
      data: { userSelections: mockSelections },
      isLoading: false,
      isFetching: false,
      isError: false,
      error: null,
      failureReason: null,
    } as unknown as ReturnType<typeof useGetSelectionsQuery>);

    const { result } = renderHook(() =>
      useUserSelections({ competition: 'bracket-1' })
    );

    expect(result.current.userSelections).toEqual(mockSelections);
    expect(result.current.isUserSelectionsExists).toBe(true);
  });

  it('returns isUserSelectionsExists as false when no matching competition', () => {
    const mockSelections = [
      { id: '1', competition: 'bracket-1', selections: [] },
    ];

    mockUseGetSelectionsQuery.mockReturnValue({
      data: { userSelections: mockSelections },
      isLoading: false,
      isFetching: false,
      isError: false,
      error: null,
      failureReason: null,
    } as unknown as ReturnType<typeof useGetSelectionsQuery>);

    const { result } = renderHook(() =>
      useUserSelections({ competition: 'bracket-2' })
    );

    expect(result.current.isUserSelectionsExists).toBe(false);
  });

  it('returns loading state', () => {
    mockUseGetSelectionsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isFetching: true,
      isError: false,
      error: null,
      failureReason: null,
    } as unknown as ReturnType<typeof useGetSelectionsQuery>);

    const { result } = renderHook(() => useUserSelections());

    expect(result.current.isGetSelectionsLoading).toBe(true);
    expect(result.current.isGetSelectionsFetching).toBe(true);
  });

  it('returns error state', () => {
    mockUseGetSelectionsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isFetching: false,
      isError: true,
      error: new Error('Test error'),
      failureReason: null,
    } as unknown as ReturnType<typeof useGetSelectionsQuery>);

    const { result } = renderHook(() => useUserSelections());

    expect(result.current.isGetSelectionsError).toBe(true);
  });
});
