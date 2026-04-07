import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import * as Sentry from '@sentry/react';

import { logSentryException } from '../logSentryException';
import { CustomSentryErrorType } from '../sentry.types';

vi.mock('@sentry/react', () => ({
  captureException: vi.fn(),
}));

describe('logSentryException', () => {
  const originalEnv = process.env.MODE;
  const mockError = new Error('Test error');

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env.MODE = originalEnv;
    vi.restoreAllMocks();
  });

  describe('in local mode', () => {
    beforeEach(() => {
      process.env.MODE = 'local';
    });

    it('should log to console instead of Sentry', () => {
      logSentryException(mockError, CustomSentryErrorType.AUTH_ERROR);

      expect(console.log).toHaveBeenCalledWith(
        `Sentry exception: ${mockError}`
      );
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });

    it('should log I18N_INIT_FAILURE error to console', () => {
      const i18nError = new Error('i18n initialization failed');
      logSentryException(i18nError, CustomSentryErrorType.I18N_INIT_FAILURE);

      expect(console.log).toHaveBeenCalledWith(
        `Sentry exception: ${i18nError}`
      );
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });

    it('should log UNEXPECTED_API_ERROR to console', () => {
      const apiError = new Error('API error');
      logSentryException(apiError, CustomSentryErrorType.UNEXPECTED_API_ERROR);

      expect(console.log).toHaveBeenCalledWith(
        `Sentry exception: ${apiError}`
      );
      expect(Sentry.captureException).not.toHaveBeenCalled();
    });
  });

  describe('in production mode', () => {
    beforeEach(() => {
      process.env.MODE = 'production';
    });

    it('should send exception to Sentry with correct tags', () => {
      logSentryException(mockError, CustomSentryErrorType.AUTH_ERROR);

      expect(Sentry.captureException).toHaveBeenCalledWith(mockError, {
        tags: {
          type: CustomSentryErrorType.AUTH_ERROR,
        },
      });
      expect(console.log).not.toHaveBeenCalled();
    });

    it('should send I18N_INIT_FAILURE to Sentry', () => {
      const i18nError = new Error('i18n initialization failed');
      logSentryException(i18nError, CustomSentryErrorType.I18N_INIT_FAILURE);

      expect(Sentry.captureException).toHaveBeenCalledWith(i18nError, {
        tags: {
          type: CustomSentryErrorType.I18N_INIT_FAILURE,
        },
      });
    });

    it('should send UNEXPECTED_API_ERROR to Sentry', () => {
      const apiError = new Error('API error');
      logSentryException(apiError, CustomSentryErrorType.UNEXPECTED_API_ERROR);

      expect(Sentry.captureException).toHaveBeenCalledWith(apiError, {
        tags: {
          type: CustomSentryErrorType.UNEXPECTED_API_ERROR,
        },
      });
    });
  });

  describe('in development mode', () => {
    beforeEach(() => {
      process.env.MODE = 'development';
    });

    it('should send exception to Sentry in non-local environments', () => {
      logSentryException(mockError, CustomSentryErrorType.AUTH_ERROR);

      expect(Sentry.captureException).toHaveBeenCalledWith(mockError, {
        tags: {
          type: CustomSentryErrorType.AUTH_ERROR,
        },
      });
      expect(console.log).not.toHaveBeenCalled();
    });
  });

  describe('error handling', () => {
    beforeEach(() => {
      process.env.MODE = 'production';
    });

    it('should handle errors with custom messages', () => {
      const customError = new Error('Custom error message');
      logSentryException(customError, CustomSentryErrorType.AUTH_ERROR);

      expect(Sentry.captureException).toHaveBeenCalledWith(customError, {
        tags: {
          type: CustomSentryErrorType.AUTH_ERROR,
        },
      });
    });

    it('should handle errors with stack traces', () => {
      const errorWithStack = new Error('Error with stack');
      errorWithStack.stack = 'Error: Error with stack\n    at test.ts:1:1';
      
      logSentryException(errorWithStack, CustomSentryErrorType.UNEXPECTED_API_ERROR);

      expect(Sentry.captureException).toHaveBeenCalledWith(errorWithStack, {
        tags: {
          type: CustomSentryErrorType.UNEXPECTED_API_ERROR,
        },
      });
    });
  });
});
