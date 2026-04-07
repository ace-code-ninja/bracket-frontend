import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import * as Sentry from '@sentry/react';

import { logSentryMessage } from '../logSentryMessage';
import { HandledSentryErrorType } from '../sentry.types';

vi.mock('@sentry/react', () => ({
  captureMessage: vi.fn(),
}));

describe('logSentryMessage', () => {
  const originalEnv = process.env.MODE;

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

    it('should log message to console without extra data', () => {
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE);

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: undefined`
      );
      expect(Sentry.captureMessage).not.toHaveBeenCalled();
    });

    it('should log message to console with extra data', () => {
      const extraData = { userId: '123', endpoint: '/api/test' };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: ${JSON.stringify(extraData)}`
      );
      expect(Sentry.captureMessage).not.toHaveBeenCalled();
    });

    it('should log message with complex extra data', () => {
      const complexData = {
        user: { id: '123', name: 'Test User' },
        error: { code: 500, message: 'Server error' },
        timestamp: new Date().toISOString(),
      };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        complexData
      );

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: ${JSON.stringify(complexData)}`
      );
      expect(Sentry.captureMessage).not.toHaveBeenCalled();
    });
  });

  describe('in production mode', () => {
    beforeEach(() => {
      process.env.MODE = 'production';
    });

    it('should send message to Sentry without extra data', () => {
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE);

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        undefined
      );
      expect(console.log).not.toHaveBeenCalled();
    });

    it('should send message to Sentry with extra data', () => {
      const extraData = { userId: '123', endpoint: '/api/test' };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );
      expect(console.log).not.toHaveBeenCalled();
    });

    it('should send message with nested extra data', () => {
      const nestedData = {
        request: {
          method: 'POST',
          url: '/api/users',
          body: { name: 'Test' },
        },
        response: {
          status: 500,
          data: null,
        },
      };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        nestedData
      );

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        nestedData
      );
    });
  });

  describe('in development mode', () => {
    beforeEach(() => {
      process.env.MODE = 'development';
    });

    it('should send message to Sentry in non-local environments', () => {
      const extraData = { test: 'data' };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );
      expect(console.log).not.toHaveBeenCalled();
    });
  });

  describe('edge cases', () => {
    beforeEach(() => {
      process.env.MODE = 'local';
    });

    it('should handle empty extra object', () => {
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE, {});

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: {}`
      );
    });

    it('should handle extra data with null values', () => {
      const extraData = { value: null, other: 'test' };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: ${JSON.stringify(extraData)}`
      );
    });

    it('should handle extra data with undefined values', () => {
      const extraData = { value: undefined, other: 'test' };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: ${JSON.stringify(extraData)}`
      );
    });

    it('should handle extra data with arrays', () => {
      const extraData = { items: [1, 2, 3], tags: ['error', 'api'] };
      logSentryMessage(
        HandledSentryErrorType.UNEXPECTED_API_RESPONSE,
        extraData
      );

      expect(console.log).toHaveBeenCalledWith(
        `Sentry message: ${HandledSentryErrorType.UNEXPECTED_API_RESPONSE}, extra: ${JSON.stringify(extraData)}`
      );
    });
  });

  describe('mode switching', () => {
    it('should switch behavior when MODE changes from local to production', () => {
      process.env.MODE = 'local';
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE);
      expect(console.log).toHaveBeenCalled();
      expect(Sentry.captureMessage).not.toHaveBeenCalled();

      vi.clearAllMocks();

      process.env.MODE = 'production';
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE);
      expect(console.log).not.toHaveBeenCalled();
      expect(Sentry.captureMessage).toHaveBeenCalled();
    });
  });
});
