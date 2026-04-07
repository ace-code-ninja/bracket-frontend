import { z } from 'zod';

//* Define your environment variables schema here, so you get type safety throughout your app
export const EnvSchema = z.object({
  // Core envs
  API_BASE_URL: z.string(), // API URL
  ASSETS_STORAGE_URL: z.string(), // Asset storage URL
  STORAGE_RESOURCE_NAME: z.string(), // Storage account name for blob configs
  GLITCH_TIP_DSN: z.string(), // Sentry DSN

  // Google Analytics
  GTM_TOKEN: z.string(),
  GTAG_ENABLED: z
    .string()
    .refine((s) => s === 'true' || s === 'false')
    .transform((s) => s === 'true'),

  // Optional
  IFRAME_LOCATION_URL: z.string().optional(), // Used for redirecting
  // ENABLED_LANGUAGES: z.string().optional(), // Languages env variables

  DEBUG_MODE: z
    .string()
    .refine((s) => s === 'true' || s === 'false')
    .transform((s) => s === 'true')
    .optional()
    .default('false'),
});
