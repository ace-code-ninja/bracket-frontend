import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useCommonBracketSettings } from '../useCommonBracketSettings';
import { useHeroSection } from '../useHeroSection';

// Mock dependencies
vi.mock('@/config/env', () => ({
  env: {
    ASSETS_STORAGE_URL: 'https://assets.example.com',
  },
}));

vi.mock('../useCommonBracketSettings', () => ({
  useCommonBracketSettings: vi.fn(),
}));

const mockUseCommonBracketSettings = vi.mocked(useCommonBracketSettings);

describe('useHeroSection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Game phase: preSelections', () => {
    it('returns preSelections backgrounds when game is awaiting start', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: false,
        hasTheDeadlinePassed: false,
        isGameAwaitingStart: true,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('preSelections');
      expect(result.current.mobileBackground).toBe(
        'https://assets.example.com/hero-section/preSelections-mobile.webp'
      );
      expect(result.current.desktopBackground).toBe(
        'https://assets.example.com/hero-section/preSelections-desktop.webp'
      );
    });

    it('returns preSelections backgrounds as fallback when all flags are false', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: false,
        hasTheDeadlinePassed: false,
        isGameAwaitingStart: false,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('preSelections');
      expect(result.current.mobileBackground).toBe(
        'https://assets.example.com/hero-section/preSelections-mobile.webp'
      );
      expect(result.current.desktopBackground).toBe(
        'https://assets.example.com/hero-section/preSelections-desktop.webp'
      );
    });
  });

  describe('Game phase: selectionsOpened', () => {
    it('returns selectionsOpened backgrounds when brackets are opened', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: true,
        hasTheDeadlinePassed: false,
        isGameAwaitingStart: false,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('selectionsOpened');
      expect(result.current.mobileBackground).toBe(
        'https://assets.example.com/hero-section/selectionsOpened-mobile.webp'
      );
      expect(result.current.desktopBackground).toBe(
        'https://assets.example.com/hero-section/selectionsOpened-desktop.webp'
      );
    });
  });

  describe('Game phase: postSelections', () => {
    it('returns postSelections backgrounds when deadline has passed', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: true,
        hasTheDeadlinePassed: true,
        isGameAwaitingStart: false,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('postSelections');
      expect(result.current.mobileBackground).toBe(
        'https://assets.example.com/hero-section/postSelections-mobile.webp'
      );
      expect(result.current.desktopBackground).toBe(
        'https://assets.example.com/hero-section/postSelections-desktop.webp'
      );
    });
  });

  describe('Priority logic', () => {
    it('prioritizes isGameAwaitingStart over hasTheDeadlinePassed', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: false,
        hasTheDeadlinePassed: true,
        isGameAwaitingStart: true,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('preSelections');
    });

    it('prioritizes hasTheDeadlinePassed over isBracketsOpened', () => {
      mockUseCommonBracketSettings.mockReturnValue({
        isBracketsOpened: true,
        hasTheDeadlinePassed: true,
        isGameAwaitingStart: false,
      } as unknown as ReturnType<typeof useCommonBracketSettings>);

      const { result } = renderHook(() => useHeroSection());

      expect(result.current.gamePhase).toBe('postSelections');
    });
  });
});
