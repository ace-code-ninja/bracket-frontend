import { describe, expect, it } from 'vitest';

import { getFilledFormPercentage } from '@/components/auth/getFilledFormPercentage.helper';

describe('getFilledFormPercentage', () => {
  it('should return 100% when all fields are filled', () => {
    const values = {
      email: 'test@example.com',
      password: 'password123',
      username: 'testuser',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should return 0% when all fields are undefined', () => {
    const values = {
      email: undefined,
      password: undefined,
      username: undefined,
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(0);
  });

  it('should return 50% when half of fields are filled', () => {
    const values = {
      email: 'test@example.com',
      password: undefined,
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(50);
  });

  it('should return 33.33% when one of three fields is filled', () => {
    const values = {
      email: 'test@example.com',
      password: undefined,
      username: undefined,
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBeCloseTo(33.33, 2);
  });

  it('should return 66.67% when two of three fields are filled', () => {
    const values = {
      email: 'test@example.com',
      password: 'password123',
      username: undefined,
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBeCloseTo(66.67, 2);
  });

  it('should count empty string as filled', () => {
    const values = {
      email: '',
      password: 'password123',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should count null as filled', () => {
    const values = {
      email: null,
      password: 'password123',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should count false as filled', () => {
    const values = {
      isAdult: false,
      email: 'test@example.com',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should count 0 as filled', () => {
    const values = {
      age: 0,
      email: 'test@example.com',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should handle empty object', () => {
    const values = {};

    const result = getFilledFormPercentage(values);

    expect(result).toBeNaN();
  });

  it('should handle single field', () => {
    const values = {
      email: 'test@example.com',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(100);
  });

  it('should handle many fields', () => {
    const values = {
      field1: 'value1',
      field2: 'value2',
      field3: undefined,
      field4: 'value4',
      field5: undefined,
      field6: 'value6',
      field7: 'value7',
      field8: undefined,
      field9: 'value9',
      field10: 'value10',
    };

    const result = getFilledFormPercentage(values);

    expect(result).toBe(70);
  });
});
