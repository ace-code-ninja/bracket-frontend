import { env } from '@/config/env';

export const logger = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  info: (message: string, ...args: any[]) => {
    if (!env.DEBUG_MODE) return;
    console.info(`[DEBUG LOGGER] ${message}`, ...args);
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: (message: string, ...args: any[]) => {
    if (!env.DEBUG_MODE) return;
    console.error(`[DEBUG LOGGER] ${message}`, ...args);
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  warn: (message: string, ...args: any[]) => {
    if (!env.DEBUG_MODE) return;
    console.warn(`[DEBUG LOGGER] ${message}`, ...args);
  },
};
