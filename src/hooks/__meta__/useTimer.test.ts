import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useTimer } from '../useTimer';

// Mock dayjs
vi.mock('dayjs', () => {
  const mockDayjs = () => ({
    tz: () => ({
      unix: () => 1700000000, // Fixed timestamp for testing
    }),
  });
  mockDayjs.extend = vi.fn();
  return { default: mockDayjs };
});

// Mock date utils
vi.mock('@/utils/date.utils', () => ({
  dateToCurrentTZ: vi.fn((date) => ({
    unix: () => {
      if (!date) return 0;
      // Return a timestamp 1 day in the future
      return 1700000000 + 86400;
    },
  })),
}));

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('returns default values when no date is provided', () => {
    const { result } = renderHook(() => useTimer());

    expect(result.current.remainingTime).toEqual({
      days: 0,
      hours: '00',
      minutes: '00',
      seconds: '00',
    });
    expect(result.current.isExpired).toBe(false);
  });

  it('returns remaining time when date is provided', () => {
    const { result } = renderHook(() => useTimer('2026-03-01T00:00:00Z'));

    expect(result.current.remainingTime.days).toBeGreaterThanOrEqual(0);
    expect(result.current.isExpired).toBe(false);
  });

  it('does not start interval when skip is true', () => {
    const setIntervalSpy = vi.spyOn(global, 'setInterval');

    renderHook(() => useTimer('2026-03-01T00:00:00Z', { skip: true }));

    expect(setIntervalSpy).not.toHaveBeenCalled();
  });

  it('starts interval when skip is false', () => {
    const setIntervalSpy = vi.spyOn(global, 'setInterval');

    renderHook(() => useTimer('2026-03-01T00:00:00Z', { skip: false }));

    expect(setIntervalSpy).toHaveBeenCalledWith(expect.any(Function), 1000);
  });

  it('clears interval on unmount', () => {
    const clearIntervalSpy = vi.spyOn(global, 'clearInterval');

    const { unmount } = renderHook(() => useTimer('2026-03-01T00:00:00Z'));

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it('formats hours, minutes, seconds with leading zeros', () => {
    const { result } = renderHook(() => useTimer('2026-03-01T00:00:00Z'));

    expect(result.current.remainingTime.hours).toMatch(/^\d{2}$/);
    expect(result.current.remainingTime.minutes).toMatch(/^\d{2}$/);
    expect(result.current.remainingTime.seconds).toMatch(/^\d{2}$/);
  });
});
