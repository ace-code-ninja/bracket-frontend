import { ErrorEvent } from '@sentry/react';

const sensitiveKeys = [
  'token',
  'password',
  'id',
  'email',
  'phone',
  'address',
  'username',
  'ip',
];

/**
 * Scrub PII information from the error event
 * Removes the following information from the error events extra object:
 * 1. Any keys that contain the word "token"
 * 2. Any keys that contain the word "password"
 * 3. Any keys that contain the word "id"
 * 4. Any keys that contains the word 'email'
 * 5. Any keys that contains the word 'phone'
 * 6. Any keys that contains the word 'address'
 * 7. Any keys that contains the word 'username'
 * 8. Any keys that contains the word 'ip'
 */
export const scrubPIInformation = (errorEvent: ErrorEvent): ErrorEvent => {
  const { extra } = errorEvent;

  if (extra) {
    Object.keys(extra).forEach((key) => {
      if (sensitiveKeys.includes(key.toLowerCase())) {
        delete extra[key];
      }
    });
  }

  return errorEvent;
};
