import { useEffect } from 'react';

import { env } from '@/config/env';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dataLayer: any[];
  }
}

export const useGTMPageViewTrack = () => {
  useEffect(() => {
    if (env.GTAG_ENABLED && env.GTM_TOKEN && window?.dataLayer) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'page_view',
      });
    }
  }, []);
};
