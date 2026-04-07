import dayjs from 'dayjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  dateToCurrentTZ,
  isDateAfterNow,
  isDateBeforeNow,
  isSameOrBeforeToday,
  isTodayDate,
} from '@/utils/date.utils';

describe('date.utils', () => {
  beforeEach(() => {
    // Mock the current time to a fixed date for consistent testing
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-03-15T12:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('dateToCurrentTZ', () => {
    it('should convert string date to current timezone', () => {
      const date = '2024-03-15T10:00:00Z';
      const result = dateToCurrentTZ(date);

      expect(result.isValid()).toBe(true);
      expect(dayjs.isDayjs(result)).toBe(true);
    });

    it('should convert dayjs object to current timezone', () => {
      const date = dayjs('2024-03-15T10:00:00Z');
      const result = dateToCurrentTZ(date);

      expect(result.isValid()).toBe(true);
      expect(dayjs.isDayjs(result)).toBe(true);
    });

    it('should handle undefined date', () => {
      const result = dateToCurrentTZ(undefined);

      expect(dayjs.isDayjs(result)).toBe(true);
    });
  });

  describe('isTodayDate', () => {
    it('should return true for today date', () => {
      const todayDate = '2024-03-15T12:00:00Z';
      const result = isTodayDate(todayDate);

      expect(result).toBe(true);
    });

    it('should return false for yesterday date', () => {
      const yesterdayDate = '2024-03-14T12:00:00Z';
      const result = isTodayDate(yesterdayDate);

      expect(result).toBe(false);
    });

    it('should return false for tomorrow date', () => {
      const tomorrowDate = '2024-03-16T12:00:00Z';
      const result = isTodayDate(tomorrowDate);

      expect(result).toBe(false);
    });
  });

  describe('isDateAfterNow', () => {
    it('should return true for future date', () => {
      const futureDate = '2024-03-16T12:00:00Z';
      const result = isDateAfterNow(futureDate);

      expect(result).toBe(true);
    });

    it('should return false for past date', () => {
      const pastDate = '2024-03-14T12:00:00Z';
      const result = isDateAfterNow(pastDate);

      expect(result).toBe(false);
    });

    it('should return false for current time', () => {
      const currentDate = '2024-03-15T12:00:00Z';
      const result = isDateAfterNow(currentDate);

      expect(result).toBe(false);
    });

    it('should handle dayjs object', () => {
      const futureDate = dayjs('2024-03-16T12:00:00Z');
      const result = isDateAfterNow(futureDate);

      expect(result).toBe(true);
    });

    it('should handle undefined', () => {
      const result = isDateAfterNow(undefined);

      expect(result).toBe(false);
    });

    it('should handle null', () => {
      const result = isDateAfterNow(null);

      expect(result).toBe(false);
    });
  });

  describe('isDateBeforeNow', () => {
    it('should return true for past date', () => {
      const pastDate = '2024-03-14T12:00:00Z';
      const result = isDateBeforeNow(pastDate);

      expect(result).toBe(true);
    });

    it('should return false for future date', () => {
      const futureDate = '2024-03-16T12:00:00Z';
      const result = isDateBeforeNow(futureDate);

      expect(result).toBe(false);
    });

    it('should return false for current time', () => {
      const currentDate = '2024-03-15T12:00:00Z';
      const result = isDateBeforeNow(currentDate);

      expect(result).toBe(false);
    });

    it('should handle dayjs object', () => {
      const pastDate = dayjs('2024-03-14T12:00:00Z');
      const result = isDateBeforeNow(pastDate);

      expect(result).toBe(true);
    });

    it('should handle undefined', () => {
      const result = isDateBeforeNow(undefined);

      expect(result).toBe(false);
    });

    it('should handle null', () => {
      const result = isDateBeforeNow(null);

      expect(result).toBe(false);
    });
  });

  describe('isSameOrBeforeToday', () => {
    it('should return true for today date', () => {
      const todayDate = '2024-03-15T12:00:00Z';
      const result = isSameOrBeforeToday(todayDate);

      expect(result).toBe(true);
    });

    it('should return true for past date', () => {
      const pastDate = '2024-03-14T12:00:00Z';
      const result = isSameOrBeforeToday(pastDate);

      expect(result).toBe(true);
    });

    it('should return false for future date', () => {
      const futureDate = '2024-03-16T12:00:00Z';
      const result = isSameOrBeforeToday(futureDate);

      expect(result).toBe(false);
    });

    it('should handle Date object', () => {
      const pastDate = new Date('2024-03-14T12:00:00Z');
      const result = isSameOrBeforeToday(pastDate);

      expect(result).toBe(true);
    });

    it('should handle undefined', () => {
      const result = isSameOrBeforeToday(undefined);

      // dayjs treats undefined as current date, so it returns true
      expect(result).toBe(true);
    });

    it('should handle null', () => {
      const result = isSameOrBeforeToday(null);

      expect(result).toBe(false);
    });
  });
});
