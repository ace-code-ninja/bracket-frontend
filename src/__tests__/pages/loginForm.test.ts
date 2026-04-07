import { describe, expect, it } from 'vitest';

import { loginFormSchema } from '@/api/auth/loginForm.schema';

describe('Login Form Schema', () => {
  it('should validate correct email and password', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123',
    };

    const result = loginFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should accept any string as email (no format validation)', () => {
    const data = {
      email: 'invalid-email',
      password: 'password123',
    };

    const result = loginFormSchema.safeParse(data);
    // Schema only checks for non-empty string, not email format
    expect(result.success).toBe(true);
  });

  it('should reject empty email', () => {
    const invalidData = {
      email: '',
      password: 'password123',
    };

    const result = loginFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should accept empty password (no min length validation)', () => {
    const data = {
      email: 'test@example.com',
      password: '',
    };

    const result = loginFormSchema.safeParse(data);
    // Schema only checks for presence, not min length
    expect(result.success).toBe(true);
  });

  it('should reject missing fields', () => {
    const invalidData = {};

    const result = loginFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
