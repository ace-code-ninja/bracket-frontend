import '@testing-library/jest-dom/vitest';

// Set required env variables for tests (Vite uses VITE_ prefix)
process.env.VITE_API_BASE_URL ??= 'http://localhost:3000';
process.env.VITE_ASSETS_STORAGE_URL ??= 'http://localhost:3000/assets';
process.env.VITE_STORAGE_RESOURCE_NAME ??= 'test-resource-name';
process.env.VITE_GTM_TOKEN ??= 'GTM-TEST';
process.env.VITE_GTAG_ENABLED ??= 'false';
process.env.VITE_GLITCH_TIP_DSN ??= 'https://test@test.glitchtip.com/1';
