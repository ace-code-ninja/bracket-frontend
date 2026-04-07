import * as Sentry from '@sentry/react';

import { CustomSentryErrorType } from './sentry.types';

export const logSentryException = (
  error: Error,
  type: CustomSentryErrorType,
): void => {
  if (process.env.MODE === 'local') {
    // eslint-disable-next-line no-console
    console.log(`Sentry exception: ${error}`);
  } else {
    Sentry.captureException(error, {
      tags: {
        type,
      },
    });
  }
};
