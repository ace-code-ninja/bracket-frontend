import React from 'react';

import { useLocation } from '@tanstack/react-router';

import analytics from '@/hooks/GoogleAnalytics/analytics';

export const useGoogleAnalytics = () => {
  const location = useLocation();

  React.useEffect(() => {
    console.info('Google Analytics: Init Google Analytics');
    analytics.init();
  }, []);

  React.useEffect(() => {
    analytics.sendPageview(location.pathname);
  }, [location]);
};
