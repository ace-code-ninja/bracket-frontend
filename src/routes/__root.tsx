import { lazy, useState } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRootRoute } from '@tanstack/react-router';
import { AnimatePresence } from 'framer-motion';

import { queryConfig } from '@/api/react-query.config.ts';

import { Layout } from '@/components/Layout/index.tsx';
import { SignInModal } from '@/components/Modals/SignInModal.tsx';
import AnimatedOutlet from '@/components/animations/route-transitions/AnimatedOutlet.component';
import { Toaster } from '@/components/ui/toaster';

import { CustomerProvider } from '@/providers/Customer.provider';
import { MetadataProvider } from '@/providers/Metadata.provider.tsx';
import { LocalStorageProvider } from '@/providers/localStorage.context.tsx';

// Router
//* Devtools should only be used in development
const TanStackRouterDevtools =
  process.env.NODE_ENV === 'production'
    ? () => null
    : lazy(() => {
        return import('@tanstack/router-devtools').then((res) => ({
          default: res.TanStackRouterDevtools,
        }));
      });

export const Route = createRootRoute({
  component: RootComponent,
});

export function RootComponent() {
  // State
  const [queryClient] = useState(() => {
    return new QueryClient({
      defaultOptions: queryConfig,
    });
  });

  // Disable GA
  // useGoogleAnalytics();

  return (
    <QueryClientProvider client={queryClient}>
      <LocalStorageProvider>
        <MetadataProvider />
        <CustomerProvider>
          <Layout>
            {/* Animated Route Transitions */}
            <AnimatePresence mode='popLayout'>
              <AnimatedOutlet />
            </AnimatePresence>
          </Layout>

          {/* This is for any notifications that need to be shown to the user */}
          <Toaster />

          {/* Show it for private routes */}
          <SignInModal />
        </CustomerProvider>

        {/* Dev tools that should be hidden in production */}
        <TanStackRouterDevtools position='bottom-right' />
      </LocalStorageProvider>
    </QueryClientProvider>
  );
}
