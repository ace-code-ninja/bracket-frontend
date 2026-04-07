import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useModals } from '../useModals';

// Mock useGameStore
vi.mock('@/store/zustand/useGame.store', () => ({
  useGameStore: vi.fn(),
}));

import { useGameStore } from '@/store/zustand/useGame.store';

const mockUseGameStore = vi.mocked(useGameStore);

describe('useModals', () => {
  const mockSetIsLoginModalOpen = vi.fn();
  const mockSetIsTiebreakerModalOpen = vi.fn();
  const mockSetIsCongratsSavePicksModalOpen = vi.fn();
  const mockSetIsShareModalOpen = vi.fn();
  const mockSetIsMakeBetModalOpen = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    mockUseGameStore.mockReturnValue({
      isLoginModalOpen: false,
      setIsLoginModalOpen: mockSetIsLoginModalOpen,
      isTiebreakerModalOpen: false,
      setIsTiebreakerModalOpen: mockSetIsTiebreakerModalOpen,
      isCongratsSavePicksModalOpen: false,
      setIsCongratsSavePicksModalOpen: mockSetIsCongratsSavePicksModalOpen,
      isShareModalOpen: false,
      setIsShareModalOpen: mockSetIsShareModalOpen,
      isMakeBetModalOpen: false,
      setIsMakeBetModalOpen: mockSetIsMakeBetModalOpen,
    } as unknown as ReturnType<typeof useGameStore>);
  });

  it('returns login modal state and setter', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.isLoginModalOpen).toBe(false);
    expect(result.current.setIsLoginModalOpen).toBe(mockSetIsLoginModalOpen);
  });

  it('returns tiebreaker modal state and setter', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.isTiebreakerModalOpen).toBe(false);
    expect(result.current.setIsTiebreakerModalOpen).toBe(
      mockSetIsTiebreakerModalOpen
    );
  });

  it('returns congrats save picks modal state and setter', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.isCongratsSavePicksModalOpen).toBe(false);
    expect(result.current.setIsCongratsSavePicksModalOpen).toBe(
      mockSetIsCongratsSavePicksModalOpen
    );
  });

  it('returns share modal state and setter', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.isShareModalOpen).toBe(false);
    expect(result.current.setIsShareModalOpen).toBe(mockSetIsShareModalOpen);
  });

  it('returns make bet modal state and setter', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.isMakeBetModalOpen).toBe(false);
    expect(result.current.setIsMakeBetModalOpen).toBe(mockSetIsMakeBetModalOpen);
  });

  it('reflects updated modal states from store', () => {
    mockUseGameStore.mockReturnValue({
      isLoginModalOpen: true,
      setIsLoginModalOpen: mockSetIsLoginModalOpen,
      isTiebreakerModalOpen: true,
      setIsTiebreakerModalOpen: mockSetIsTiebreakerModalOpen,
      isCongratsSavePicksModalOpen: true,
      setIsCongratsSavePicksModalOpen: mockSetIsCongratsSavePicksModalOpen,
      isShareModalOpen: true,
      setIsShareModalOpen: mockSetIsShareModalOpen,
      isMakeBetModalOpen: true,
      setIsMakeBetModalOpen: mockSetIsMakeBetModalOpen,
    } as unknown as ReturnType<typeof useGameStore>);

    const { result } = renderHook(() => useModals());

    expect(result.current.isLoginModalOpen).toBe(true);
    expect(result.current.isTiebreakerModalOpen).toBe(true);
    expect(result.current.isCongratsSavePicksModalOpen).toBe(true);
    expect(result.current.isShareModalOpen).toBe(true);
    expect(result.current.isMakeBetModalOpen).toBe(true);
  });
});
