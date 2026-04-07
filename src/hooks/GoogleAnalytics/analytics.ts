import ReactGA from 'react-ga4';

import { IS_PRODUCTION, env } from '@/config/env';

function init() {
  //  Enable debug mode on the local development environment
  ReactGA.initialize(env.GTM_TOKEN, {
    gaOptions: {
      debug: !IS_PRODUCTION,
    },
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sendEvent({ event, ...payload }: any) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });

  // ReactGA.event({ category: 'General', action: event, event, ...payload });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sendPageview(page: any) {
  ReactGA.send({ hitType: 'pageview', page });
}

export default {
  init,
  sendEvent,
  sendPageview,
};
