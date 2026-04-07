import { StrictMode, Suspense } from 'react';

import * as Sentry from '@sentry/react';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import { Provider as ChakraProvider } from '@/components/ui/provider';

import { env } from './config/env';
// import i18n (needs to be bundled ;))
import './i18n';
// CSS
import './index.css';
// Import the generated route tree
import { routeTree } from './routeTree.gen';
import { setupStore } from './store/redux';

Sentry.init({
  dsn: env.GLITCH_TIP_DSN,
  environment:
    import.meta.env.MODE === 'production' ? 'production' : 'development',
});

// Create a new router instance
const router = createRouter({ routeTree });

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const store = setupStore();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChakraProvider defaultTheme='system' enableSystem>
      <Provider store={store}>
        <Suspense
          fallback={
            <div className='flex h-screen w-screen items-center justify-center'>
              <svg className='animate-spin h-10 w-10' viewBox='0 0 40 40'></svg>
            </div>
          }
        >
          <RouterProvider router={router} />
        </Suspense>
      </Provider>
    </ChakraProvider>
  </StrictMode>
);
